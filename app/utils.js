const fs = require( "fs" );

function parseInput( input ) {
  let currWord = "";
  let inSingleQuotes = false;
  let inDoubleQuotes = false;
  const result = [];

  for ( const char of input ) {
    if ( char === "'" && !inDoubleQuotes ) {
      inSingleQuotes = !inSingleQuotes;
      continue;
    }

    if ( char === '"' ) {
      inDoubleQuotes = !inDoubleQuotes;
      continue;
    }

    if ( char === " " && !inSingleQuotes && !inDoubleQuotes ) {
      if ( currWord ) {
        result.push( currWord );
      }
      currWord = "";
      continue;
    }

    currWord += char;
  }

  if ( currWord ) {
    result.push( currWord );
  }

  return result;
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

function updatePrompt( rl ) {
  const user = process.env.USER;
  const cwd = process.cwd().split( "/" ).pop();
  const green = "\x1b[32m";
  const blue = "\x1b[34m";
  const reset = "\x1b[0m";

  if ( user ) {
    rl.setPrompt( `${green}${user} ${blue}~/${cwd}${reset} $ ` );
  }
}

module.exports = { parseInput, findExecutable, updatePrompt };
