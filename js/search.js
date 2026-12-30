function searchWords( query ) {
	return query
		.toLowerCase()
		.split( /\s+/ )
		.map( ( word ) => word.replace( /^[<\/]+/, "" ).replace( /[\/>]+$/, "" ).replace( /\(\)$/, "" ) )
		.filter( ( word ) => word.length > 0 );
}

function searchEntries( entries, query ) {
	const words = searchWords( query );
	if ( words.length === 0 ) {
		return [];
	}
	const hasAll = ( text ) => words.every( ( word ) => text.includes( word ) );

	return entries
		.map( ( entry ) => {
			const title = entry.title.toLowerCase();
			const titleAndCategories = [ title, ...entry.categories.map( ( category ) => category.toLowerCase() ) ].join( "\n" );
			const everything = titleAndCategories + "\n" + entry.text.toLowerCase();
			const rank = hasAll( title ) ? 0 : hasAll( titleAndCategories ) ? 1 : hasAll( everything ) ? 2 : -1;
			return { entry, title, rank };
		} )
		.filter( ( match ) => match.rank >= 0 )
		.sort( ( a, b ) => a.rank - b.rank || a.title.localeCompare( b.title ) )
		.map( ( match ) => match.entry );
}

document.addEventListener( "DOMContentLoaded", () => {
	const searchField = document.querySelector( "#searchField" );
	if ( !searchField ) {
		return;
	}
	const searchButton = document.querySelector( "#searchButton" );
	const resultsDiv = document.querySelector( "#resultsDiv" );
	let entries = null;

	async function loadEntries() {
		if ( !entries ) {
			const response = await fetch( searchField.dataset.index );
			if ( !response.ok ) {
				throw new Error( "Search index returned " + response.status );
			}
			entries = await response.json();
		}
		return entries;
	}

	function showMessage( text ) {
		const message = document.createElement( "p" );
		message.textContent = text;
		resultsDiv.replaceChildren( message );
	}

	function showResults( results ) {
		if ( results.length === 0 ) {
			showMessage( "Sorry, but there were no matches for this term." );
			return;
		}
		showMessage( `There were ${ results.length } hit(s) for this term:` );
		const list = document.createElement( "ul" );
		results.forEach( ( result ) => {
			const link = document.createElement( "a" );
			link.href = result.url;
			link.textContent = result.title;
			const item = document.createElement( "li" );
			item.append( link );
			list.append( item );
		} );
		resultsDiv.append( list );
	}

	async function search() {
		searchButton.disabled = true;
		try {
			showResults( searchEntries( await loadEntries(), searchField.value ) );
		} catch ( error ) {
			console.error( error );
			showMessage( "Sorry, search is not available right now." );
		} finally {
			searchButton.disabled = false;
		}
	}

	searchButton.addEventListener( "click", search );
	searchField.addEventListener( "keydown", ( event ) => {
		if ( event.key === "Enter" && !searchButton.disabled ) {
			search();
		}
	} );

	const searchTerms = new URLSearchParams( window.location.search ).get( "searchterms" );
	if ( searchTerms ) {
		searchField.value = searchTerms;
		search();
	}
} );
