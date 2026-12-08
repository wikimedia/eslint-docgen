'use strict';

const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = [
	{
		ignores: [
			// Test plugins contain fake rules
			'tests/cases/plugin/',
			'tests/cases/plugin-flat/',
			'tests/cases/plugin-scoped/',
			'coverage/'
		]
	},
	...wikimedia( 'common', 'node', 'language/es2018' ),
	...wikimedia( 'mocha' ).map( ( config ) => ( { ...config, files: [ 'tests/**' ] } ) ),
	{
		rules: {
			'es-x/no-hashbang': 'off'
		}
	}
];
