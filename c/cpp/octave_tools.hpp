#pragma once

#include "cm.h"
#include "cm_commons.h"
#include "lib/mcp/cm_mcp_server.hpp"

namespace octave { class interpreter; }

namespace mcp_octave {

inline constexpr char slot[] = "mcp-octave";
inline constexpr int frame_size = 128 * 1024;

/// Synchronous Octave behavior. Construct and dispatch on the interpreter thread.
class OctaveTools final : public CyanMycelium::Mcp::IMcpBehavior {
public:
    explicit OctaveTools(octave::interpreter& engine);
    const char* Namespace() const override { return "octave"; }
    const char* instructions() const;
    int GetTools(CyanMycelium::Mcp::McpTool* out, int capacity) const override;
    int ExecuteTool(const char* tool, CyanMycelium::JsonReader* args, CyanMycelium::JsonWriter* result) override;
    int GetResources(CyanMycelium::Mcp::McpResource* out, int capacity) const override;
    int ReadResource(const char* uri, CyanMycelium::JsonWriter* result) override;

private:
    octave::interpreter& engine_;
};

/// Add rich tool descriptors and skill discovery to the native provider.
/// CyanMycelium still dispatches tools/call, resources and other ordinary methods.
int dispatch(CyanMycelium::Mcp::McpServer& server, CyanMycelium::Mcp::IMessageTransport& transport,
             const char* request, int length);
}
