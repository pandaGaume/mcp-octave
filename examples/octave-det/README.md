# Exemple autonome de `octave.det`

Cet exemple calcule le déterminant d’une matrice réelle carrée. Le client et le serveur MCP utilisent `LoopbackTransport` de `mcp-core`. L’exemple n’ouvre aucun port et ne touche pas au slot `mcp-octave` du broker.

## Où lire le code

| Élément | Rôle |
| --- | --- |
| [determinant.hpp](../../c/cpp/determinant.hpp) | Déclare dans le décorateur le nom MCP, les types, les clés, les propriétés d’exécution et la fonction Octave. |
| [en-US.json](grammars/default/en-US.json) et [fr.json](grammars/default/fr.json) | Fournissent `tools["octave.det"].title`, `description` et `properties.A` selon les conventions de `McpGrammar`. |
| [main.cpp](main.cpp) | Publie le descripteur MCP généré par [mcp_function.cpp](../../c/cpp/mcp_function.cpp). Un même interpréteur Octave exécute les calculs. |
| [example.mjs](example.mjs) | Reçoit le descripteur compilé, charge les grammaires avec `loadGrammarDirectory` et appelle le serveur avec `McpClient`. |

## Contrat compilé

```cpp
inline const auto determinant = McpFunction("octave.det")
    .input<Matrix>("A")
    .output<double>("value")
    .stateless()
    .deterministic()
    .readOnly()
    .bind("det");
```

Le décorateur et le générateur de schémas sont communs au slot et à l’exemple. Chaque type C++ sélectionne une spécialisation de `Type<T>`. `Matrix` donne un tableau non vide de lignes non vides de nombres et `double` donne un nombre. `write_schema` place chaque champ dans un objet à propriété obligatoire unique et refuse les autres propriétés. Le lecteur natif contrôle que toutes les lignes ont la même longueur. La fonction de calcul vérifie que la matrice est carrée.

Le processus natif transmet le descripteur complet en mémoire au démarrage. La lecture des arguments et l’écriture du résultat utilisent les mêmes clés que les schémas. Pour modifier ce contrat, changer le décorateur et recompiler. Pour modifier le texte, éditer les grammaires et relancer l’exemple.

`annotations.readOnlyHint` est une indication MCP standard. Les deux indicateurs `stateless` et `deterministic` sont des métadonnées du provider sous `_meta["io.cyanmycelium/execution"]`. Ils décrivent le calcul et n’activent aucun routage. Le déterminisme suppose un environnement numérique identique.

Le chargeur de `mcp-core` normalise `default/en-US.json` en `default:en-us` et `default/fr.json` en `default:fr`. La langue de repli est `default:en-us`. Le serveur applique les textes lors de `tools/list`. Le test vérifie que seuls `title`, `description` et `inputSchema.properties.A.description` sont ajoutés au descripteur compilé.

## Exemple de calcul

Le client gère les métadonnées de protocole. On lui fournit ces paramètres pour `tools/call`.

```json
{
    "name": "octave.det",
    "arguments": { "A": [[4, 1], [1, 3]] }
}
```

Le calcul donne `4 × 3 - 1 × 1 = 11`. Le résultat contient `structuredContent` égal à `{"value":11}` et la même valeur JSON dans `content[0].text`. Une matrice singulière peut avoir un déterminant nul. Une matrice rectangulaire produit une erreur d’outil.

## Compiler et tester sous Windows

Depuis la racine du dépôt `mcp-octave`, utiliser le même environnement Octave, CMake et MinGW que pour le provider. Node.js doit être dans le PATH. L’exemple utilise les sorties déjà compilées de `../mcp-core/dist` et les sources de CyanMycelium et du broker référencées par le projet.

```powershell
$prefix = Join-Path $env:LOCALAPPDATA 'mcp-octave\octave-11.3.0-w64\mingw64'
$bin = Join-Path $prefix 'bin'
$previousPath = $env:Path
$previousHome = $env:OCTAVE_HOME
try {
    $env:OCTAVE_HOME = $prefix
    $env:Path = "$bin;$previousPath"
    cmake -S examples/octave-det -B c/build-det -G "MinGW Makefiles" "-DCMAKE_C_COMPILER=$bin\gcc.exe" "-DCMAKE_CXX_COMPILER=$bin\g++.exe" "-DOCTAVE_ROOT=$prefix" -DBUILD_TESTING=OFF
    if ($LASTEXITCODE -ne 0) { throw 'Configuration failed' }
    cmake --build c/build-det --target octave-det --parallel 4
    if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
    ctest --test-dir c/build-det -V --no-tests=error
    if ($LASTEXITCODE -ne 0) { throw 'Test failed' }
} finally {
    $env:OCTAVE_HOME = $previousHome
    $env:Path = $previousPath
}
```

Le test exécute les mêmes cas en anglais américain et en français, avec `initialize` puis avec MCP `2026-07-28`. Un seul processus natif traite les appels successifs. Les échanges entre le programme Node et ce processus sont internes à la démonstration.
