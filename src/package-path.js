'use strict';

const { packageDirectorySync } = require( 'pkg-dir' );
const path = require( 'upath' );
const dir = packageDirectorySync();

function packagePath( p ) {
	return path.join( dir, p );
}

module.exports = packagePath;
