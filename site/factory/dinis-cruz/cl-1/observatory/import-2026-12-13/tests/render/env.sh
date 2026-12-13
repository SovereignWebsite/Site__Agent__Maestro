mkdir -p home tmp run
chmod 700 run
unset DISPLAY
export HOME=$PWD/home TMPDIR=$PWD/tmp XDG_RUNTIME_DIR=$PWD/run
export GDK_BACKEND=wayland WAYLAND_DISPLAY=sim GTK_THEME=Adwaita GSETTINGS_BACKEND=memory NO_AT_BRIDGE=1
