#include <octave/oct.h>
#include <octave/interpreter.h>

#include <iostream>
#include <stdexcept>
#include <string>

#include "octave_tools.hpp"
#include "catalog.hpp"
#include <vector>
#include "mcpb/mcpb_provider.h"
#include "mcpb_port_host.h"

namespace {
namespace mcp = CyanMycelium::Mcp;

void require(bool ok, const char* message)
{
    if (!ok) throw std::runtime_error(message);
}

// Initialization builds the slot path. Only polling would open a socket.
void check_provider(const char* name)
{
    mcpb_port_t port{};
    mcpb_port_host_t host{};
    mcpb_provider_t provider{};
    uint8_t rx[4096];
    mcpb_provider_config_t config{};
    config.name = name;
    config.host = "127.0.0.1";
    config.port = 3000;
    config.rx_buffer = rx;
    config.rx_capacity = sizeof(rx);
    require(mcpb_port_host_init(&port, &host) == MCPB_OK, "Host port initialization failed");
    require(mcpb_provider_init(&provider, &port, &config) == MCPB_OK, "Provider initialization failed");
    const std::string path(provider.path);
    mcpb_provider_stop(&provider);
    require(path == "/provider/mcp-octave", "Wrong broker slot path");
    std::cout << "C99 provider " << path << '\n';
}

class LocalCall final : public mcp::IMessageTransport {
public:
    explicit LocalCall(const char* body) : request(body) {}
    int run(mcp::McpServer& server)
    {
        return mcp_octave::dispatch(server, *this, request.data(), static_cast<int>(request.size()));
    }

    int ReadFrame(CyanMycelium::IOutputStream* dest) override
    {
        if (!open) return 0;
        open = false;
        return dest->Write(request.data(), static_cast<int>(request.size()));
    }

    int WriteFrame(const char* data, int length) override
    {
        reply.assign(data, length);
        return length;
    }

    bool IsOpen() const override { return open; }
    void Close() override { open = false; }

    std::string reply;

private:
    const std::string request;
    bool open = true;
};
}

int main(int argc, char** argv)
{
    try {
        octave::interpreter engine;
        engine.initialize_history(false);
        require(engine.execute() == 0, "Octave initialization failed");
        mcp_octave::OctaveTools solver(engine);
        mcp::McpServer server(mcp_octave::slot, "0.1.0", mcp_octave::frame_size, mcp_octave::frame_size);
        server.SetInstructions(solver.instructions());
        check_provider(server.Name());
        require(server.RegisterBehavior(&solver), "MCP registration failed");
        const auto count = static_cast<int>(mcp_octave::catalog::tools().size());
        std::vector<mcp::McpTool> descriptors(count);
        require(solver.GetTools(descriptors.data(), count) == count, "Missing registered tools");
        LocalCall list(R"({"jsonrpc":"2.0","id":5,"method":"tools/list","params":{}})");
        require(list.run(server) > 0, "tools/list failed");
        require(argc == 3 && list.reply.find(argv[1]) != std::string::npos, "Wrong grammar");
        require(list.reply.find(R"("name":"octave.treelayout")") != std::string::npos &&
                list.reply.find(R"("name":"octave.det")") != std::string::npos &&
                list.reply.find(R"("outputSchema":)") != std::string::npos, "Incomplete tool catalog");
        LocalCall manifest(R"({"jsonrpc":"2.0","id":8,"method":"skills/list","params":{}})");
        require(manifest.run(server) > 0 && manifest.reply.find(argv[2]) != std::string::npos, "Wrong skill manifest");
        LocalCall skill(R"({"jsonrpc":"2.0","id":9,"method":"resources/read","params":{"uri":"skill://mcp-octave/SKILL.md"}})");
        require(skill.run(server) > 0 && skill.reply.find(argv[2]) != std::string::npos, "Wrong skill language");
        LocalCall unknown(R"({"jsonrpc":"2.0","id":6,"method":"resources/read","params":{"uri":"skill://missing/SKILL.md"}})");
        require(unknown.run(server) > 0 && unknown.reply.find(R"("code":-32602)") != std::string::npos, "Wrong resource error");

        LocalCall call(R"({"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"octave.solve_linear","arguments":{"A":[[3,1],[2,4]],"b":[9,16]}}})");
        require(call.run(server) > 0, "MCP dispatch failed");
        std::cout << "MCP " << call.reply << '\n';
        require(call.reply.find(R"("id":7)") != std::string::npos &&
                call.reply.find(R"("text":"[2,3]")") != std::string::npos, "Unexpected MCP response");
        require(call.reply.find(R"("structuredContent":{"x":[2,3]})") != std::string::npos,
                "Missing structured linear solution");

        LocalCall det(R"({"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"octave.det","arguments":{"A":[[4,1],[1,3]]}}})");
        require(det.run(server) > 0 && det.reply.find(R"("structuredContent":{"value":11})") != std::string::npos,
                "Unexpected determinant");
        LocalCall nonsquare(R"({"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"octave.det","arguments":{"A":[[1,2]]}}})");
        require(nonsquare.run(server) > 0 && nonsquare.reply.find(R"("isError":true)") != std::string::npos,
                "Expected a square matrix error");
        LocalCall ragged(R"({"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"octave.det","arguments":{"A":[[1,2],[3]]}}})");
        require(ragged.run(server) > 0 && ragged.reply.find(R"("isError":true)") != std::string::npos,
                "Expected an invalid matrix error");
        LocalCall empty(R"({"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"octave.det","arguments":{"A":[]}}})");
        require(empty.run(server) > 0 && empty.reply.find(R"("isError":true)") != std::string::npos &&
                empty.reply.find(R"("id":13)") != std::string::npos, "Empty matrix must reach tool validation");
        LocalCall empty_row(R"({"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"octave.det","arguments":{"A":[[]]}}})");
        require(empty_row.run(server) > 0 && empty_row.reply.find(R"("isError":true)") != std::string::npos &&
                empty_row.reply.find(R"("id":14)") != std::string::npos, "Empty row must reach tool validation");
        // The five generator states must survive a seeded calculation and a failed one.
        for (const auto* generator : {"rand", "randn", "rande", "randg", "randp"}) {
            const auto before = engine.feval(generator, ovl("state"), 1)(0);
            LocalCall sample(R"({"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"octave.randn","arguments":{"n":3,"seed":42}}})");
            require(sample.run(server) > 0 && sample.reply.find("structuredContent") != std::string::npos,
                    "Seeded calculation failed");
            LocalCall bad(R"({"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"octave.randg","arguments":{"shape":-1,"n":3,"seed":42}}})");
            require(bad.run(server) > 0 && bad.reply.find(R"("isError":true)") != std::string::npos,
                    "Expected a gamma domain error");
            const auto after = engine.feval(generator, ovl("state"), 1)(0);
            require(engine.feval("isequal", ovl(before, after), 1)(0).bool_value(),
                    "A calculation modified the shared generator state");
        }
        return 0;
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
