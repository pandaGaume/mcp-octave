# Traitement du signal

[Index](README.md) · [English](../en-US/signal-processing.md)

[`ifft`](#octaveifft) · [`fft2`](#octavefft2) · [`ifft2`](#octaveifft2) · [`fftn`](#octavefftn) · [`ifftn`](#octaveifftn) · [`fftconv`](#octavefftconv) · [`fftfilt`](#octavefftfilt) · [`filter`](#octavefilter) · [`filter2`](#octavefilter2) · [`freqz`](#octavefreqz) · [`sinc`](#octavesinc) · [`unwrap`](#octaveunwrap) · [`autoreg_matrix`](#octaveautoreg_matrix) · [`bartlett`](#octavebartlett) · [`blackman`](#octaveblackman) · [`hamming`](#octavehamming) · [`hanning`](#octavehanning) · [`detrend`](#octavedetrend) · [`durbinlevinson`](#octavedurbinlevinson) · [`fftshift`](#octavefftshift) · [`ifftshift`](#octaveifftshift) · [`fractdiff`](#octavefractdiff) · [`hurst`](#octavehurst) · [`periodogram`](#octaveperiodogram) · [`sinetone`](#octavesinetone) · [`sinewave`](#octavesinewave) · [`spectral_adf`](#octavespectral_adf) · [`spectral_xdf`](#octavespectral_xdf) · [`spencer`](#octavespencer) · [`stft`](#octavestft) · [`synthesis`](#octavesynthesis) · [`yulewalker`](#octaveyulewalker) · [`arch_fit`](#octavearch_fit) · [`arch_test`](#octavearch_test) · [`lin2mu`](#octavelin2mu) · [`mu2lin`](#octavemu2lin)

## octave.ifft

**Inverser la transformée de Fourier d’un spectre réel**

GNU Octave 11.3.0 · [ifft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value { real number [1..∞], imag number [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.ifft","arguments":{"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[1,0,0,0],"imag":[0,0.5,0,-0.5]}}
```

## octave.fft2

**Calculer la transformée de Fourier discrète d’une matrice réelle**

GNU Octave 11.3.0 · [fft2](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fft2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft2.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.fft2","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[10,-2],[-4,0]],"imag":[[0,0],[0,0]]}}
```

## octave.ifft2

**Inverser la transformée de Fourier discrète d’une matrice réelle**

GNU Octave 11.3.0 · [ifft2](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifft2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fft2.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.ifft2","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[2.5,-0.5],[-1,0]],"imag":[[0,0],[0,0]]}}
```

## octave.fftn

**Calculer la transformée de Fourier discrète d’une matrice réelle**

GNU Octave 11.3.0 · [fftn](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fftn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fftn.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.fftn","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[10,-2],[-4,0]],"imag":[[0,0],[0,0]]}}
```

## octave.ifftn

**Inverser la transformée de Fourier discrète d’une matrice réelle**

GNU Octave 11.3.0 · [ifftn](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifftn) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/fftn.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value { real number [1..∞] [1..∞], imag number [1..∞] [1..∞] }`

**Exemple** · `tools/call`

```json
{"name":"octave.ifftn","arguments":{"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":{"real":[[2.5,-0.5],[-1,0]],"imag":[[0,0],[0,0]]}}
```

## octave.fftconv

**Convoluer des vecteurs par FFT**

GNU Octave 11.3.0 · [fftconv](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fftconv) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/fftconv.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..512]` | Oui | Échantillons d’entrée. |
| `y` | `number [1..512]` | Oui | Deuxième signal. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fftconv","arguments":{"x":[1,2,1,0],"y":[0.5,0.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.4999999999999999,1.5,1.5,0.5,-1.3877787807814457e-17]}
```

## octave.fftfilt

**Appliquer par FFT un filtre à réponse impulsionnelle finie**

GNU Octave 11.3.0 · [fftfilt](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fftfilt) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/fftfilt.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `b` | `number [1..256]` | Oui | Second opérande. |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fftfilt","arguments":{"b":[0.5,0.5],"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.4999999999999999,1.5,1.5,0.5]}
```

## octave.filter

**Filtrer des échantillons par une fonction de transfert rationnelle**

GNU Octave 11.3.0 · [filter](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-filter) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/libinterp/corefcn/filter.cc))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `b` | `number [1..256]` | Oui | Coefficients du numérateur. |
| `a` | `number [1..256]` | Oui | Coefficients du dénominateur. |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.filter","arguments":{"b":[0.5,0.5],"a":[1],"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.5,1.5,1.5,0.5]}
```

## octave.filter2

**Appliquer un filtre bidimensionnel à une matrice**

GNU Octave 11.3.0 · [filter2](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-filter2) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/filter2.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `kernel` | `number [1..64] [1..64]` | Oui | Coefficients du filtre. |
| `A` | `number [1..64] [1..64]` | Oui | Matrice d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.filter2","arguments":{"kernel":[[1,0],[0,1]],"A":[[1,2],[3,4]]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[5,2],[3,4]]}
```

## octave.freqz

**Évaluer la réponse d’un filtre en radians par échantillon**

GNU Octave 11.3.0 · [freqz](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-freqz) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/freqz.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `b` | `number [1..256]` | Oui | Coefficients du numérateur. |
| `a` | `number [1..256]` | Oui | Coefficients du dénominateur. |
| `n` | `integer [2..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `response { real number [1..∞], imag number [1..∞] }`, `frequency number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.freqz","arguments":{"b":[0.5,0.5],"a":[1],"n":4}}
```

**Résultat** · `structuredContent`

```json
{"response":{"real":[1,0.8535533905932737,0.5,0.1464466094067262],"imag":[0,-0.3535533905932738,-0.5,-0.3535533905932738]},"frequency":[0,0.7853981633974483,1.5707963267948966,2.356194490192345]}
```

## octave.sinc

**Évaluer le sinus cardinal normalisé**

GNU Octave 11.3.0 · [sinc](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-sinc) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/sinc.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sinc","arguments":{"x":[0,0.5,1]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0.6366197723675814,3.8981718325193755e-17]}
```

## octave.unwrap

**Éliminer les sauts de phase en radians**

GNU Octave 11.3.0 · [unwrap](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-unwrap) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/unwrap.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.unwrap","arguments":{"x":[0,1,5,6]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,1,-1.2831853071795862,-0.28318530717958623]}
```

## octave.autoreg_matrix

**Construire la matrice de régression autorégressive**

GNU Octave 11.3.0 · [autoreg_matrix](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-autoreg_005fmatrix) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/autoreg_matrix.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number [1..128]` | Oui | Valeurs observées. |
| `order` | `integer [1..16]` | Oui | Ordre du modèle. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.autoreg_matrix","arguments":{"y":[1,2,1,0],"order":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[[1,0],[1,1],[1,2],[1,1]]}
```

## octave.bartlett

**Générer une fenêtre de bartlett**

GNU Octave 11.3.0 · [bartlett](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-bartlett) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/bartlett.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.bartlett","arguments":{"n":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.5,1,0.5,0]}
```

## octave.blackman

**Générer une fenêtre de blackman**

GNU Octave 11.3.0 · [blackman](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-blackman) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/blackman.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.blackman","arguments":{"n":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[-1.3877787807814457e-17,0.3399999999999999,0.9999999999999999,0.3400000000000001,-1.3877787807814457e-17]}
```

## octave.hamming

**Générer une fenêtre de hamming**

GNU Octave 11.3.0 · [hamming](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-hamming) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/hamming.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hamming","arguments":{"n":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.08000000000000002,0.54,1,0.5400000000000001,0.08000000000000002]}
```

## octave.hanning

**Générer une fenêtre de hanning**

GNU Octave 11.3.0 · [hanning](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-hanning) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/hanning.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.hanning","arguments":{"n":5}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.49999999999999994,1,0.5000000000000001,0]}
```

## octave.detrend

**Retirer une tendance polynomiale**

GNU Octave 11.3.0 · [detrend](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-detrend) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/detrend.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `order` | `integer [0..16]` | Oui | Ordre du modèle. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.detrend","arguments":{"x":[1,2,1,0],"order":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[-0.5999999999999999,0.8000000000000003,0.20000000000000018,-0.3999999999999999]}
```

## octave.durbinlevinson

**Effectuer la récurrence de Durbin-Levinson**

GNU Octave 11.3.0 · [durbinlevinson](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-durbinlevinson) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/durbinlevinson.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `c` | `number [1..256]` | Oui | Autocovariances à partir du décalage zéro. |

**Sortie** · `coefficients number [1..∞]`, `variance number`

**Exemple** · `tools/call`

```json
{"name":"octave.durbinlevinson","arguments":{"c":[1,0.5,0.25]}}
```

**Résultat** · `structuredContent`

```json
{"coefficients":[0,0.5],"variance":0.75}
```

## octave.fftshift

**Centrer la fréquence nulle**

GNU Octave 11.3.0 · [fftshift](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fftshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/fftshift.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fftshift","arguments":{"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0,1,2]}
```

## octave.ifftshift

**Annuler le décalage du spectre**

GNU Octave 11.3.0 · [ifftshift](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-ifftshift) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/ifftshift.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.ifftshift","arguments":{"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[1,0,1,2]}
```

## octave.fractdiff

**Différencier une série à un ordre fractionnaire**

GNU Octave 11.3.0 · [fractdiff](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-fractdiff) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/fractdiff.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |
| `d` | `number` | Oui | Ordre fractionnaire entre -1 et 1. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.fractdiff","arguments":{"x":[1,4,3,7,5,8,2,3,6,9,10,7,3,5,6,7,2,1,4,3,2,7,1,8,9,6,4,7,5,8,3,2],"d":0.25}}
```

**Résultat** · `structuredContent`

```json
{"value":[1.0000000000000004,3.750000000000001,1.90625,5.820312500000001,2.7124023437500004,5.7510986328125,-1.0994720458984377,1.021152496337891,4.083832144737244,6.381114155054092,6.371310900896789,2.6834225049242377,-0.9373977785580789,2.08727245098271,2.930218090479684,3.6657364775787764,-1.6852565986702999,-1.5933209742046355,2.0210378574057977,0.5586753725439886,-0.2951200322292684,5.007339753123588,-2.1162974263770984,5.992645947522839,5.586249802566336,1.861039035975946,0.2509802326201256,3.797487280126629,1.227178318886342,4.5335626575769465,-1.1432265304241902,-1.1473184387404298]}
```

## octave.hurst

**Estimer l’exposant de Hurst**

GNU Octave 11.3.0 · [hurst](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-hurst) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/hurst.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number`

**Exemple** · `tools/call`

```json
{"name":"octave.hurst","arguments":{"x":[1,4,3,7,5,8,2,3,6,9,10,7,3,5,6,7,2,1,4,3,2,7,1,8,9,6,4,7,5,8,3,2]}}
```

**Résultat** · `structuredContent`

```json
{"value":0.49419445552060226}
```

## octave.periodogram

**Estimer le spectre de puissance à longueur de FFT fixée**

GNU Octave 11.3.0 · [periodogram](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-periodogram) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/periodogram.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `power number [1..∞]`, `frequency number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.periodogram","arguments":{"x":[1,2,1,0]}}
```

**Résultat** · `structuredContent`

```json
{"power":[0.6366197723675814,0.3183098861837907,0],"frequency":[0,1.5707963267948966,3.141592653589793]}
```

## octave.sinetone

**Échantillonner une sinusoïde à une fréquence donnée en hertz**

GNU Octave 11.3.0 · [sinetone](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-sinetone) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/sinetone.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `frequency` | `number` | Oui | Fréquence en hertz. |
| `rate` | `integer [1..1024]` | Oui | Fréquence d’échantillonnage en hertz. |
| `seconds` | `integer [1..2]` | Oui | Durée en secondes. |
| `amplitude` | `number` | Oui | Amplitude de crête. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sinetone","arguments":{"frequency":1,"rate":8,"seconds":1,"amplitude":1}}
```

**Résultat** · `structuredContent`

```json
{"value":[0.7071067811865476,1,0.7071067811865476,1.2246467991473532e-16,-0.7071067811865475,-1,-0.7071067811865477,-2.4492935982947064e-16]}
```

## octave.sinewave

**Générer une sinusoïde de période donnée en échantillons**

GNU Octave 11.3.0 · [sinewave](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-sinewave) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/sinewave.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `n` | `integer [1..1024]` | Oui | Nombre d’échantillons. |
| `period` | `integer [1..1024]` | Oui | Période en échantillons. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.sinewave","arguments":{"n":4,"period":4}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,1,1.2246467991473532e-16,-1]}
```

## octave.spectral_adf

**Estimer la densité spectrale à partir des autocovariances**

GNU Octave 11.3.0 · [spectral_adf](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-spectral_005fadf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/spectral_adf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `c` | `number [1..256]` | Oui | Autocovariances à partir du décalage zéro. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spectral_adf","arguments":{"c":[1,0.5,0.25,0.125]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,1.5],[0.25,1],[0.5,0.5],[0.75,1]]}
```

## octave.spectral_xdf

**Estimer la densité spectrale d’une série**

GNU Octave 11.3.0 · [spectral_xdf](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-spectral_005fxdf) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/spectral_xdf.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spectral_xdf","arguments":{"x":[1,0,-1,0,1,0,-1,0,1,0,-1,0,1,0,-1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0,-5.551115123125783e-17],[0.0625,0.14644660940672627],[0.125,0.4999999999999997],[0.1875,0.8535533905932731],[0.25,1],[0.3125,0.853553390593274],[0.375,0.49999999999999994],[0.4375,0.14644660940672627],[0.5,-5.551115123125783e-17],[0.5625,0.14644660940672627],[0.625,0.4999999999999997],[0.6875,0.8535533905932731],[0.75,1],[0.8125,0.853553390593274],[0.875,0.49999999999999994],[0.9375,0.14644660940672627]]}
```

## octave.spencer

**Lisser une série par moyenne mobile de Spencer**

GNU Octave 11.3.0 · [spencer](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-spencer) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/spencer.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.spencer","arguments":{"x":[1,0,-1,0,1,0,-1,0,1,0,-1,0,1,0,-1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0,0,0,0,0,0,-2.7755575615628914e-17,-3.469446951953614e-18,0,0,0,0,0,0,0]}
```

## octave.stft

**Calculer les amplitudes de Fourier à court terme**

Calculer les amplitudes de Fourier à court terme. Fenêtres de Hann de 8 échantillons, pas de 2 et 4 coefficients positifs.

GNU Octave 11.3.0 · [stft](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-stft) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/stft.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [8..512]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞] [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.stft","arguments":{"x":[1,0,-1,0,1,0,-1,0,1,0,-1,0,1,0,-1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[[0.15096886790241903,0.15096886790241903,0.15096886790241903,0.15096886790241903,0.15096886790241903],[1.0403625331883741,1.0403625331883741,1.0403625331883741,1.0403625331883741,1.0403625331883741],[1.75,1.75,1.75,1.75,1.75],[1.0403625331883741,1.0403625331883741,1.0403625331883741,1.0403625331883741,1.0403625331883741]]}
```

## octave.synthesis

**Reconstruire les échantillons d’une analyse de Fourier à court terme**

Reconstruire les échantillons d’une analyse de Fourier à court terme. Fenêtres de Hann de 8 échantillons, pas de 2 et 4 coefficients positifs.

GNU Octave 11.3.0 · [synthesis](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-synthesis) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/synthesis.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [8..512]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.synthesis","arguments":{"x":[1,0,-1,0,1,0,-1,0,1,0,-1,0,1,0,-1,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,1,0,-1,0,1,0,-1,0,1]}
```

## octave.yulewalker

**Résoudre les équations de Yule-Walker**

GNU Octave 11.3.0 · [yulewalker](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-yulewalker) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/yulewalker.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `c` | `number [1..256]` | Oui | Autocovariances à partir du décalage zéro. |

**Sortie** · `coefficients number [1..∞]`, `variance number`

**Exemple** · `tools/call`

```json
{"name":"octave.yulewalker","arguments":{"c":[1,0.5,0.25]}}
```

**Résultat** · `structuredContent`

```json
{"coefficients":[0.5,0],"variance":0.75}
```

## octave.arch_fit

**Estimer les paramètres d’un modèle ARCH**

GNU Octave 11.3.0 · [arch_fit](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arch_005ffit) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arch_fit.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number [1..256]` | Oui | Valeurs observées. |
| `order` | `integer [1..8]` | Oui | Ordre du modèle. |
| `lags` | `integer [1..8]` | Oui | Nombre de retards. |

**Sortie** · `variance number [1..∞]`, `regression number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.arch_fit","arguments":{"y":[1,4,3,7,5,8,2,3,6,9,10,7,3,5,6,7,2,1,4,3,2,7,1,8,9,6,4,7,5,8,3,2],"order":1,"lags":1}}
```

**Résultat** · `structuredContent`

```json
{"variance":[5.120633979001618,0.19046360071080912],"regression":[3.7956464416816997,0.23422191959053243]}
```

## octave.arch_test

**Tester la présence d’effets ARCH**

Tester l’hétéroscédasticité conditionnelle d’une autorégression. Renvoie la valeur p et la statistique du multiplicateur de Lagrange.

GNU Octave 11.3.0 · [arch_test](https://docs.octave.org/v11.3.0/Signal-Processing.html#index-arch_005ftest) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/signal/arch_test.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `y` | `number [3..256]` | Oui | Série d’observations non constante. |
| `order` | `integer [1..8]` | Oui | Ordre de l’autorégression. |
| `lags` | `integer [1..8]` | Oui | Nombre de retards des résidus au carré. |

**Sortie** · `pval number`, `lm number`

L’hypothèse nulle est la constance de la variance conditionnelle. Le slot accepte la signature autorégressive. Son [adaptateur](../../c/cpp/octave/mcp_octave_adapter.m) utilise la projection aux moindres carrés des résidus au carré normalisés et la fonction gamma incomplète supérieure régularisée pour la probabilité de queue du khi-deux. Le paquet statistics reste déchargé dans l’interpréteur partagé. Les [tests du broker](../../node/tests/catalog-broker.mjs) comparent six cas à arch_test avec statistics 1.8.3.

**Exemple** · `tools/call`

```json
{"name":"octave.arch_test","arguments":{"y":[2,3,2,8,4,6,2,5,4,8,2,1,3,5,2,6],"order":1,"lags":2}}
```

**Résultat** · `structuredContent`

```json
{"pval":0.6404120422072882,"lm":0.8912869876802181}
```

## octave.lin2mu

**Coder les échantillons audio selon la loi μ**

GNU Octave 11.3.0 · [lin2mu](https://docs.octave.org/v11.3.0/Audio-Data-Processing.html#index-lin2mu) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/audio/lin2mu.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.lin2mu","arguments":{"x":[0,0.25,-0.5]}}
```

**Résultat** · `structuredContent`

```json
{"value":[255,159,15]}
```

## octave.mu2lin

**Décoder des échantillons en loi μ vers une amplitude linéaire**

GNU Octave 11.3.0 · [mu2lin](https://docs.octave.org/v11.3.0/Audio-Data-Processing.html#index-mu2lin) ([Git](https://github.com/gnu-octave/octave/blob/release-11-3-0/scripts/audio/mu2lin.m))

| Paramètre | Type | Requis | Rôle |
| --- | --- | --- | --- |
| `x` | `number [1..256]` | Oui | Échantillons d’entrée. |

**Sortie** · `value number [1..∞]`

**Exemple** · `tools/call`

```json
{"name":"octave.mu2lin","arguments":{"x":[255,128,0]}}
```

**Résultat** · `structuredContent`

```json
{"value":[0,0.9803466796875,-0.9803466796875]}
```
