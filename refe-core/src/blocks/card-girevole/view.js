/* Si gira con il mouse, al tocco e da tastiera; la faccia nascosta non si raggiunge. */
const tocco = matchMedia( '(hover: none), (pointer: coarse)' );
const puoPassare = matchMedia( '(any-hover: hover)' );

document.querySelectorAll( '.refe-girevole' ).forEach( ( scheda ) => {
	const gira = scheda.querySelector( '.refe-girevole__gira' );
	const fronte = scheda.querySelector( '.refe-faccia--fronte' );
	const retro = scheda.querySelector( '.refe-faccia--retro' );
	const entra = ( faccia, si ) => faccia?.querySelectorAll( '[data-refe-anim]' ).forEach( ( e ) => e.classList.toggle( 'is-entrato', si ) );
	if ( ! gira || ! fronte || ! retro ) {
		// Senza rotazione i testi restano visibili.
		requestAnimationFrame( () => scheda.querySelectorAll( '.refe-faccia' ).forEach( ( f ) => entra( f, true ) ) );
		return;
	}
	let sopra = false;
	let inVista = false;
	let attesa = 0;
	// I testi della faccia che compare entrano quando la card è di taglio (57,5% della rotazione, con questa curva).
	function testi() {
		clearTimeout( attesa );
		const si = scheda.classList.contains( 'is-girata' );
		attesa = setTimeout( () => {
			entra( si ? fronte : retro, false );
			entra( si ? retro : fronte, inVista );
		}, 265 );
	}
	new IntersectionObserver(
		( [ v ] ) => {
			inVista = v.isIntersecting;
			const si = scheda.classList.contains( 'is-girata' );
			entra( si ? retro : fronte, inVista );
			if ( ! inVista ) {
				entra( si ? fronte : retro, false );
			}
		},
		{ threshold: 0.2 }
	).observe( scheda );
	function mostra( si ) {
		if ( si !== scheda.classList.contains( 'is-girata' ) ) {
			scheda.classList.toggle( 'is-girata', si );
			testi();
		}
		fronte.inert = si;
		retro.inert = ! si;
		fronte.setAttribute( 'aria-hidden', String( si ) );
		retro.setAttribute( 'aria-hidden', String( ! si ) );
		gira.setAttribute( 'aria-expanded', String( si ) );
		const nota = gira.firstElementChild;
		nota.textContent = tocco.matches ? ( si ? gira.dataset.torna : gira.dataset.tocca ) : si ? gira.dataset.fronte : gira.dataset.retro;
		// Il nome accessibile contiene il testo visibile.
		gira.setAttribute( 'aria-label', `${ nota.textContent }. ${ si ? gira.dataset.chiudi : gira.dataset.apri }` );
	}
	mostra( false );
	scheda.classList.add( 'gira-pronta' );
	gira.hidden = false;
	scheda.addEventListener( 'pointerenter', ( e ) => {
		if ( e.pointerType === 'mouse' && puoPassare.matches ) {
			sopra = true;
			mostra( true );
		}
	} );
	scheda.addEventListener( 'pointerleave', ( e ) => {
		if ( e.pointerType === 'mouse' && sopra ) {
			sopra = false;
			mostra( false );
		}
	} );
	gira.addEventListener( 'click', ( e ) => {
		if ( ! sopra || e.detail === 0 ) {
			mostra( gira.getAttribute( 'aria-expanded' ) !== 'true' );
		}
	} );
} );
