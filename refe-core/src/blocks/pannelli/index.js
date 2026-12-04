import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks, InspectorControls, useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';
import { Media } from '../../comune/editor';
import './style.scss';

function Edit( { attributes: { immagine, linea, navigazione, numero }, setAttributes } ) {
	const props = useBlockProps( { className: 'refe-pannelli' + ( linea ? ' con-linea' : '' ) + ( numero ? '' : ' senza-numero' ) } );
	const inner = useInnerBlocksProps( { className: 'refe-pannelli__elenco' }, { template: [ [ 'refe/pannello' ], [ 'refe/pannello' ] ], orientation: 'vertical' } );
	const media = <Media etichetta={ __( 'Immagine', 'refe-core' ) } valore={ immagine } onChange={ ( v ) => setAttributes( { immagine: v } ) } />;
	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Pannelli', 'refe-core' ) }>
					{ media }
					<ToggleControl __nextHasNoMarginBottom label={ __( 'Linea che si disegna', 'refe-core' ) } checked={ linea } onChange={ ( v ) => setAttributes( { linea: v } ) } />
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Navigazione', 'refe-core' ) }
						value={ navigazione }
						options={ [
							{ label: __( 'Pallini cliccabili', 'refe-core' ), value: 'punti' },
							{ label: __( 'Freccia «scorri»', 'refe-core' ), value: 'freccia' },
							{ label: __( 'Pallini e freccia', 'refe-core' ), value: 'entrambi' },
						] }
						onChange={ ( v ) => setAttributes( { navigazione: v } ) }
					/>
					<ToggleControl __nextHasNoMarginBottom label={ __( 'Numero del passo', 'refe-core' ) } help={ __( 'Mostra il paragrafo con il numero (stile Passo) sopra il titolo.', 'refe-core' ) } checked={ numero } onChange={ ( v ) => setAttributes( { numero: v } ) } />
				</PanelBody>
			</InspectorControls>
			<div { ...props }>
				<div className="refe-pannelli__scena">
					{ immagine?.url ? <img className="refe-pannelli__immagine" src={ immagine.url } alt="" /> : media }
					<div { ...inner } />
				</div>
			</div>
		</>
	);
}

registerBlockType( metadata.name, { edit: Edit, save: () => <InnerBlocks.Content /> } );
