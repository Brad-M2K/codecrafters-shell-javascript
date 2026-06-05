const { parseInput } = require( "./utils" );

const tests = [
  { input: "hello\\ world", expected: [ "hello world" ] },
  { input: "hello\\\\world", expected: [ "hello\\world" ] },
  { input: "echo\\ hi there", expected: [ "echo hi", "there" ] },
  { input: "a\\ b\\ c", expected: [ "a b c" ] },
  { input: "\\'hello\\'", expected: [ "'hello'" ] },
  { input: '\\"hello\\"', expected: [ '"hello"' ] },
  { input: "hello\\'world", expected: [ "hello'world" ] },
  { input: 'hello\\"world', expected: [ 'hello"world' ] },
];

tests.forEach( ( { input, expected } ) => {
  const actual = parseInput( input );
  const passed = JSON.stringify( actual ) === JSON.stringify( expected );

  console.log( "\nInput:   ", JSON.stringify( input ) );
  console.log( "Expected:", expected );
  console.log( "Actual:  ", actual );
  console.log( passed ? "â PASS" : "â FAIL" );
} );
