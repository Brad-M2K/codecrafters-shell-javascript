const fs = require( "fs" );

function parseInput( input ) {
  const [ command, ...rest ] = input.trim().split( /\s+/ );
  return [ command, ...rest ];
}

function findExecutable( targetCommand ) {
  const pathValue = process.env.PATH;
  const directories = pathValue.split( ":" );

  for ( const directory of directories ) {
    const fullPath = `${directory}/${targetCommand}`;

    if ( fs.existsSync( fullPath ) ) {
      try {
        fs.accessSync( fullPath, fs.constants.X_OK );

        return fullPath;
      } catch {}
    }
  }

  return null;
}

module.exports = { parseInput, findExecutable };
