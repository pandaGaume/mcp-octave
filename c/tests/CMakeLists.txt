add_executable(mcp_octave_matrix_test matrix_test.cpp)
target_link_libraries(mcp_octave_matrix_test PRIVATE mcp_octave_solver)

function(test_grammar locale title description)
    set(setting "SLOT_LOCALE=${locale}")
    if(locale STREQUAL "default")
        set(setting "--unset=SLOT_LOCALE")
    endif()
    add_test(NAME mcp_octave.matrix.${locale}
        COMMAND "${CMAKE_COMMAND}" -E env
            "OCTAVE_HOME=${OCTAVE_ROOT}"
            "PATH=${OCTAVE_ROOT}/bin;$ENV{SystemRoot}/System32;$ENV{SystemRoot}"
            "${setting}"
            "$<TARGET_FILE:mcp_octave_matrix_test>" "${title}" "${description}"
    )
    set_tests_properties(mcp_octave.matrix.${locale} PROPERTIES TIMEOUT 30)
endfunction()

test_grammar(default "Solve A*x = b" "Use the mcp-octave MCP slot")
test_grammar(en-US "Solve A*x = b" "Use the mcp-octave MCP slot")
test_grammar(fr "A*x = b pour une matrice" "Utiliser le slot MCP mcp-octave")
test_grammar(fr-FR "A*x = b pour une matrice" "Utiliser le slot MCP mcp-octave")
