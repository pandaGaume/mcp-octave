#pragma once

#include "mcp_function.hpp"

namespace mcp_octave::catalog {

struct Skill {
    const char* uri;
    const char* name;
    const char* description;
    const char* markdown;
    const char* entry;
};

/// One compiled contract and its localized, ready-to-publish descriptor.
struct Tool {
    McpFunction binding;
    const Wording& words;
    Descriptor descriptor;

    Tool(McpFunction function);
};

const std::vector<Tool>& tools();
const Skill& localized_skill();
const char* server_instructions();
void write_tools(CyanMycelium::JsonWriter& writer);
}
