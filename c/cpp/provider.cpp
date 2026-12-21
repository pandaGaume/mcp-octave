#include <octave/oct.h>
#include <octave/interpreter.h>

#include "octave_tools.hpp"
#include "mcpb/mcpb_provider.h"
#include "mcpb_port_host.h"

#include <csignal>
#include <iostream>
#include <vector>

namespace {
volatile std::sig_atomic_t stopping = 0;
void stop(int) { stopping = 1; }

void link_event(void*, const mcpb_event_t* event)
{
    if (event->type == MCPB_EVENT_CONNECTED) {
        std::cerr << "WebSocket open on /provider/" << mcp_octave::slot << '\n';
    } else {
        std::cerr << "Provider link: " << mcpb_strerror(event->error) << ' ' << event->reason << '\n';
    }
}

// One broker request per Step. The borrowed bytes expire on the next poll.
class BrokerFrame final : public CyanMycelium::Mcp::IMessageTransport {
public:
    BrokerFrame(mcpb_provider_t& provider, const char* data, int length)
        : provider_(provider), data_(data), length_(length) {}

    int ReadFrame(CyanMycelium::IOutputStream* dest) override
    {
        if (!data_) return 0;
        const int copied = dest->Write(data_, length_);
        data_ = nullptr;
        return copied == length_ ? copied : -CM_ERR_INVALID_LENGTH;
    }

    int WriteFrame(const char* data, int length) override
    {
        const int rc = mcpb_provider_send(&provider_, data, static_cast<size_t>(length));
        return rc == MCPB_OK ? length : rc;
    }

    bool IsOpen() const override { return mcpb_provider_is_connected(&provider_); }
    void Close() override { mcpb_provider_stop(&provider_); }

private:
    mcpb_provider_t& provider_;
    const char* data_;
    int length_;
};

int serve()
{
    octave::interpreter engine;
    engine.initialize_history(false);
    if (engine.execute() != 0) {
        std::cerr << "Octave initialization failed\n";
        return 1;
    }

    using mcp_octave::frame_size;
    mcp_octave::OctaveTools solver(engine);
    CyanMycelium::Mcp::McpServer server(mcp_octave::slot, "0.1.0", frame_size, frame_size);
    server.SetInstructions(solver.instructions());
    if (!server.RegisterBehavior(&solver)) {
        std::cerr << "MCP registration failed\n";
        return 1;
    }

    std::vector<uint8_t> rx(frame_size);
    mcpb_port_t port{};
    mcpb_port_host_t host{};
    mcpb_provider_t provider{};
    mcpb_provider_config_t config{};
    config.host = "127.0.0.1";
    config.port = 3000;
    config.name = server.Name();
    config.rx_buffer = rx.data();
    config.rx_capacity = rx.size();
    config.on_event = link_event;
    if (mcpb_port_host_init(&port, &host) != MCPB_OK ||
        mcpb_provider_init(&provider, &port, &config) != MCPB_OK) {
        std::cerr << "Broker transport initialization failed\n";
        return 1;
    }

    std::signal(SIGINT, stop);
    std::signal(SIGTERM, stop);
    while (!stopping) {
        const char* request = nullptr;
        size_t length = 0;
        // libmcpb handles timeouts, keepalive and reconnections.
        if (mcpb_provider_poll(&provider, &request, &length, 200) != MCPB_OK) continue;
        BrokerFrame frame(provider, request, static_cast<int>(length));
        if (mcp_octave::dispatch(server, frame, request, static_cast<int>(length)) < 0) std::cerr << "MCP frame delivery failed\n";
    }
    mcpb_provider_stop(&provider);
    return 0;
}
}

int main()
{
    try {
        return serve();
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
