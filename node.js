# Download and install fnm:
winget install Schniz.fnm
# In lieu of restarting the shell
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
# Download and install Node.js:
fnm install --use 27
# Verify the Node.js version:
node -v # Should print "v27.0.0-alpha.0.2.0".
# Verify npm version:
npm -v # Should print "12.2.3".
