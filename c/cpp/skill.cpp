#include <algorithm>
#include "catalog.hpp"
#include "octave_tools.hpp"

#include <cstring>

namespace mcp_octave {
namespace {
using namespace CyanMycelium;
namespace rpc = CyanMycelium::JsonRpc;
using Mcp::McpServer;

// Read a string from params, ignoring the other members, including _meta.
bool get_param(const rpc::ParsedFrame& frame, const char* key, char* dest, int size)
{
    if (frame.params_start < 0 || frame.params_end <= frame.params_start) return false;
    rpc::BufferInputStream source(frame.frame_bytes + frame.params_start, frame.params_end - frame.params_start);
    JsonReader reader(&source);
    if (reader.StartObject() != CM_OK) return false;
    bool found = false;
    while (reader.HasNext()) {
        char name[32]{};
        if (reader.NextName(name, sizeof(name)) != CM_OK) return false;
        if (std::strcmp(name, key) == 0) {
            std::memset(dest, 0xff, size);
            if (found || reader.NextString(dest, size) != CM_OK || std::count(dest, dest + size, '\0') != 1)
                return false;
            found = true;
        } else if (reader.SkipValue() != CM_OK) return false;
    }
    return reader.EndObject() == CM_OK && found;
}

// The native server has a closed capabilities object. Keep its version
// negotiation on this link and let the broker translate server/discover.
void initialize(const McpServer& server, const rpc::ParsedFrame& frame, JsonWriter& writer)
{
    const char* version = McpServer::PROTOCOL_VERSION;
    char requested[32]{};
    if (get_param(frame, "protocolVersion", requested, sizeof(requested))) {
        for (const char* known : McpServer::KNOWN_PROTOCOL_VERSIONS)
            if (std::strcmp(known, requested) == 0) version = known;
    }

    writer.OpenObject();
    writer.Write(version, "protocolVersion");
    writer.OpenObject("serverInfo");
    writer.Write(server.Name(), "name");
    writer.Write(server.Version(), "version");
    writer.CloseObject();
    writer.WriteRaw(R"({"tools":{},"resources":{},"extensions":{"io.modelcontextprotocol/skills":{}}})", "capabilities");
    writer.Write(server.Instructions(), "instructions");
    writer.CloseObject();
}

using catalog::localized_skill;

void write_skill(JsonWriter& writer, bool list)
{
    writer.OpenObject();
    writer.Write("complete", "resultType");
    writer.Write(0, "ttlMs");
    writer.Write("public", "cacheScope");
    if (list) {
        writer.OpenArray("skills");
        writer.WriteRaw(localized_skill().entry);
        writer.CloseArray();
    } else {
        writer.WriteRaw(localized_skill().entry, "skill");
    }
    writer.CloseObject();
}
}

int OctaveTools::GetResources(Mcp::McpResource* out, int capacity) const
{
    if (capacity < 1) return 0;
    out[0] = {localized_skill().uri, localized_skill().name, localized_skill().description, "text/markdown"};
    return 1;
}

int OctaveTools::ReadResource(const char* uri, JsonWriter* writer)
{
    if (std::strcmp(uri, localized_skill().uri) != 0) return McpServer::InvalidParams;
    writer->OpenObject();
    writer->OpenArray("contents");
    writer->OpenObject();
    writer->Write(localized_skill().uri, "uri");
    writer->Write("text/markdown", "mimeType");
    writer->Write(localized_skill().markdown, "text");
    writer->CloseObject();
    writer->CloseArray();
    writer->CloseObject();
    return CM_OK;
}

int dispatch(McpServer& server, Mcp::IMessageTransport& transport, const char* request, int length)
{
    MemoryIOStream input(length);
    if (input.Write(request, length) != length) return -CM_ERR_INVALID_LENGTH;
    rpc::ParsedFrame frame{};
    if (rpc::ParseFrame(&input, &frame) != CM_OK || !frame.has_id) return server.Step(&transport);
    const bool init = std::strcmp(frame.method, "initialize") == 0;
    const bool list = std::strcmp(frame.method, "skills/list") == 0;
    const bool get = std::strcmp(frame.method, "skills/get") == 0;
    const bool read = std::strcmp(frame.method, "resources/read") == 0;
    const bool tools = std::strcmp(frame.method, "tools/list") == 0;
    if (!init && !list && !get && !read && !tools) return server.Step(&transport);

    // Discovery is outbound only. Size it from the compiled descriptors so
    // arguments and individual calculations keep their existing frame limit.
    int capacity = 4096;
    if (tools) {
        for (const auto& tool : catalog::tools())
            capacity += static_cast<int>(tool.descriptor.json.size()) + 1;
    }
    MemoryIOStream result(capacity);
    JsonWriter writer(&result);
    MemoryIOStream envelope(capacity + 512);
    char uri[256]{};
    int rc;
    // The native resource walker converts every unresolved URI to an internal
    // error. Check our sole resource here to preserve the MCP -32602 contract.
    if ((get || read) && (!get_param(frame, "uri", uri, sizeof(uri)) || std::strcmp(uri, localized_skill().uri) != 0)) {
        rc = rpc::WriteErrorEnvelope(&envelope, frame.id, McpServer::InvalidParams,
                                     read ? "Resource not found" : "Skill not found");
    } else if (read) {
        return server.Step(&transport);
    } else {
        if (init) initialize(server, frame, writer);
        else if (tools) catalog::write_tools(writer);
        else write_skill(writer, list);
        rc = rpc::WriteResultEnvelope(&envelope, frame.id, result.PeekBuffer(), result.Available());
    }
    if (rc < 0) return rc;
    return transport.WriteFrame(envelope.PeekBuffer(), envelope.Available());
}
}
