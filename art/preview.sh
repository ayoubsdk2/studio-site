for n in perfume beverage watch automotive beauty fashion; do /home/claude/.venv-bpy/bin/python render.py $n cover 0.3 24 >/dev/null 2>&1 || echo FAIL $n; done
