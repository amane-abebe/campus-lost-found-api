B=http://localhost:3999/api/items
t(){ echo "\$ $1 ${2} ${3}"; curl -s -X $1 "$B$2" ${3:+-H 'Content-Type: application/json' -d "$3"} -w ' -> %{http_code}\n'; }
for role in student admin; do
  PORT=3999 DEMO_ROLE=$role node src/server.js >/dev/null & P=$!; sleep 1
  echo "# DEMO_ROLE=$role"
  if [ $role = student ]; then
    t GET "?type=found&status=open"
    t GET "?type=stolen"
    t GET /99
    t GET /abc
    t POST "" '{"name":"USB-C Charger","description":"White 65W","location":"Engineering","type":"found"}'
    t POST "" '{"name":""}'
    t POST "" '{bad'
    t PATCH /1 '{"status":"claimed"}'
    t PATCH /1/claim
    t PATCH /1/claim
    t DELETE /2
  else
    t DELETE /2
    t GET /2
  fi
  kill $P; wait $P 2>/dev/null
done
