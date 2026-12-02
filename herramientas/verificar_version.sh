#!/usr/bin/env bash
# Comprueba que los enlaces a imprimibles/comun.css y comun.js lleven el mismo ?v=N
# y que N haya subido si esos archivos cambiaron desde el commit base (ver DESIGN.md › Publicación).
# Uso: herramientas/verificar_version.sh [commit_base]   (por defecto HEAD~1)
set -u
base="${1:-HEAD~1}"
patron='comun\.\(css\|js\)?v=[0-9]*'
fallo=0
vers=$(grep -ho "$patron" imprimibles/*.html | sed 's/.*v=//' | sort -nu)
if [ "$(echo "$vers" | wc -l)" -gt 1 ]; then
  echo "::error::Los imprimibles cargan comun.css/js con versiones distintas: $(echo $vers)"; fallo=1
fi
if git cat-file -e "$base" 2>/dev/null && ! git diff --quiet "$base" -- imprimibles/comun.css imprimibles/comun.js; then
  viejo=$(git grep -ho "$patron" "$base" -- 'imprimibles/*.html' | sed 's/.*v=//' | sort -n | tail -1)
  nuevo=$(echo "$vers" | head -1)
  if [ "${nuevo:-0}" -le "${viejo:-0}" ]; then
    echo "::error::comun.css o comun.js cambió pero ?v= no subió (antes $viejo, ahora $nuevo)"; fallo=1
  fi
fi
[ $fallo = 0 ] && echo "Versiones de comun.css/js correctas: v=$(echo $vers)"
exit $fallo
