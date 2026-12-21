cmake_minimum_required(VERSION 3.18)
project(octave_det_example LANGUAGES C CXX)

# Reuse the repository's existing Octave and CyanMycelium build settings.
add_subdirectory("../../c" native EXCLUDE_FROM_ALL)
add_executable(octave-det main.cpp ../../c/cpp/mcp_function.cpp)
# Use the solver's public dependencies directly. Its generated catalog and
# the production provider are not needed to run this isolated example.
get_target_property(octave_headers mcp_octave_solver INTERFACE_SYSTEM_INCLUDE_DIRECTORIES)
get_target_property(octave_libraries mcp_octave_solver INTERFACE_LINK_LIBRARIES)
target_include_directories(octave-det SYSTEM PRIVATE ${octave_headers})
target_link_libraries(octave-det PRIVATE ${octave_libraries})
target_compile_features(octave-det PRIVATE cxx_std_17)

enable_testing()
add_test(NAME octave.det
    COMMAND "${CMAKE_COMMAND}" -E env
        "OCTAVE_HOME=${OCTAVE_ROOT}"
        "PATH=${OCTAVE_ROOT}/bin;$ENV{SystemRoot}/System32;$ENV{SystemRoot}"
        "${NODE_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/example.mjs" "$<TARGET_FILE:octave-det>"
)
set_tests_properties(octave.det PROPERTIES TIMEOUT 30)
