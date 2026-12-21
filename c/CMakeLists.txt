cmake_minimum_required(VERSION 3.18)
project(mcp_octave VERSION 0.1.0 LANGUAGES C CXX)

set(CMAKE_C_STANDARD 99)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

set(MCP_BROKER_ROOT "${CMAKE_CURRENT_SOURCE_DIR}/../../mcp-broker" CACHE PATH
    "Root of the mcp-broker checkout containing c/libmcpb")
set(CYANMYCELIUM_ROOT "${CMAKE_CURRENT_SOURCE_DIR}/../../../CyanMycelium" CACHE PATH
    "Root of the native CyanMycelium checkout containing include/lib/mcp")

option(BUILD_TESTING "Build the native Octave matrix test" OFF)

add_subdirectory(c99)
add_subdirectory(cpp)

if(BUILD_TESTING)
    enable_testing()
    add_subdirectory(tests)
endif()
