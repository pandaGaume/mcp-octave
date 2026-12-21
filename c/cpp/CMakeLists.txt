if(NOT EXISTS "${CYANMYCELIUM_ROOT}/include/lib/mcp/cm_mcp_server.hpp")
    message(FATAL_ERROR "Set CYANMYCELIUM_ROOT to the native CyanMycelium checkout with include/lib/mcp.")
endif()

if(NOT WIN32)
    message(FATAL_ERROR "The CyanMycelium host platform used by this project requires Windows.")
endif()

# Use the MCP subset from the upstream host test in tests/lib/mcp/run.sh.
set(cm_lib "${CYANMYCELIUM_ROOT}/src/lib")
add_library(mcp_octave_cpp STATIC
    "${cm_lib}/mcp/cm_mcp_server.cpp"
    "${cm_lib}/json/cm_json_reader.cpp"
    "${cm_lib}/json/cm_json_writer.cpp"
    "${cm_lib}/jsonrpc/cm_jsonrpc_frame.cpp"
    "${cm_lib}/io/cm_stream.cpp"
    "${cm_lib}/cm_base64.cpp"
    "${cm_lib}/cm_lib_alloc_stats.cpp"
)
target_include_directories(mcp_octave_cpp PUBLIC
    "${CYANMYCELIUM_ROOT}/include"
    "${CYANMYCELIUM_ROOT}/integrations/win/platform/include"
)
target_compile_features(mcp_octave_cpp PUBLIC cxx_std_17)
set_target_properties(mcp_octave_cpp PROPERTIES CXX_EXTENSIONS OFF)

add_library(mcp_octave::cpp ALIAS mcp_octave_cpp)
target_link_libraries(mcp_octave_cpp PUBLIC mcp_octave::c99)

# Keep the library-only build available without an Octave installation.
if(NOT OCTAVE_ROOT AND NOT BUILD_TESTING)
    return()
endif()

# Use the headers, import libraries and DLLs from the same Octave distribution.
get_filename_component(compiler_bin "${CMAKE_CXX_COMPILER}" DIRECTORY)
get_filename_component(compiler_root "${compiler_bin}" DIRECTORY)
set(OCTAVE_ROOT "${compiler_root}" CACHE PATH "Octave MinGW prefix containing bin/mkoctfile.exe")

foreach(key IN ITEMS OCTINCLUDEDIR OCTLIBDIR)
    execute_process(
        COMMAND "${OCTAVE_ROOT}/bin/mkoctfile.exe" -p ${key}
        RESULT_VARIABLE status OUTPUT_VARIABLE value OUTPUT_STRIP_TRAILING_WHITESPACE
    )
    if(NOT status STREQUAL "0" OR NOT IS_DIRECTORY "${value}")
        message(FATAL_ERROR "Cannot query ${key} from ${OCTAVE_ROOT}/bin/mkoctfile.exe. Check OCTAVE_ROOT.")
    endif()
    file(TO_CMAKE_PATH "${value}" ${key})
endforeach()

find_program(NODE_EXECUTABLE node REQUIRED)
get_filename_component(repo "${CMAKE_CURRENT_SOURCE_DIR}/../.." ABSOLUTE)
set(generator "${repo}/node/scripts/generate-grammars.mjs")
set(catalog "${CMAKE_CURRENT_BINARY_DIR}/generated_words.hpp")
add_custom_command(OUTPUT "${catalog}"
    COMMAND "${NODE_EXECUTABLE}" "${generator}" "${catalog}"
    DEPENDS "${generator}" "${repo}/grammars/default/en.json" "${repo}/grammars/default/fr.json"
            "${repo}/skills/mcp-octave/SKILL.md" "${repo}/skills/fr/mcp-octave/SKILL.md"
    VERBATIM
)
foreach(script IN ITEMS bind run numeric calculus adapter)
    configure_file("octave/mcp_octave_${script}.m" "octave/mcp_octave_${script}.m" COPYONLY)
endforeach()

add_library(mcp_octave_solver STATIC direct.cpp mcp_function.cpp catalog.cpp linear_solve.cpp octave_tools.cpp skill.cpp "${catalog}")
target_include_directories(mcp_octave_solver PRIVATE "${CMAKE_CURRENT_BINARY_DIR}")
target_compile_definitions(mcp_octave_solver PRIVATE MCP_OCTAVE_SCRIPTS="${CMAKE_CURRENT_BINARY_DIR}/octave")
target_include_directories(mcp_octave_solver PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}")
target_include_directories(mcp_octave_solver SYSTEM PUBLIC
    "${OCTINCLUDEDIR}/.." "${OCTINCLUDEDIR}" "${OCTAVE_ROOT}/include"
)
target_link_libraries(mcp_octave_solver PUBLIC
    mcp_octave::cpp
    "${OCTLIBDIR}/liboctinterp.dll.a"
    "${OCTLIBDIR}/liboctave.dll.a"
)

add_executable(mcp-octave provider.cpp)
target_link_libraries(mcp-octave PRIVATE mcp_octave_solver)
