# Activate the project-local Node.js for this site.  Usage:  source env.sh
_here="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"
export PATH="$_here/.node/bin:$PATH"
unset _here
echo "node $(node -v) / npm $(npm -v) (project-local)"
