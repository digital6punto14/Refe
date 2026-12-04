<?php
/**
 * Pannelli a scorrimento.
 *
 * @package RefeCore
 *
 * @var array     $attributes Attributi.
 * @var string    $content    Blocchi interni.
 * @var \WP_Block $block      Blocco.
 */

defined( 'ABSPATH' ) || exit;

$refe_quanti = count( $block->inner_blocks );
if ( ! $refe_quanti ) {
	return;
}
$refe_immagine  = $attributes['immagine'];
$refe_linea     = $attributes['linea'] && \Refe\Core\Impostazioni::valore( 'animazioni', 'linea' );
$refe_nav       = in_array( $attributes['navigazione'], array( 'punti', 'freccia', 'entrambi' ), true ) ? $attributes['navigazione'] : 'punti';
$refe_attributi = get_block_wrapper_attributes(
	array(
		'class' => 'refe-pannelli' . ( $refe_linea ? ' con-linea' : '' ) . ( $attributes['numero'] ? '' : ' senza-numero' ),
		'style' => \Refe\Core\Blocchi::spazio( $attributes ) . '--n:' . $refe_quanti,
	)
);
?>
<div <?php echo $refe_attributi; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Attributi composti da WordPress. ?>>
	<div class="refe-pannelli__scena">
		<?php if ( ! empty( $refe_immagine['url'] ) ) : ?>
			<img class="refe-pannelli__immagine" src="<?php echo esc_url( $refe_immagine['url'] ); ?>" alt="<?php echo esc_attr( $refe_immagine['alt'] ?? '' ); ?>" width="300" height="300" loading="lazy">
		<?php endif; ?>
		<div class="refe-pannelli__elenco" data-refe-ingresso="manuale"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Blocchi già resi. ?></div>
		<?php if ( 'freccia' !== $refe_nav ) : ?>
			<div class="refe-pannelli__punti">
				<?php for ( $refe_i = 1; $refe_i <= $refe_quanti; $refe_i++ ) : ?>
					<?php /* translators: 1: numero del passo, 2: totale. */ ?>
					<button type="button" aria-label="<?php echo esc_attr( sprintf( __( 'Vai al passo %1$d di %2$d', 'refe-core' ), $refe_i, $refe_quanti ) ); ?>"></button>
				<?php endfor; ?>
			</div>
		<?php endif; ?>
		<?php if ( 'punti' !== $refe_nav ) : ?>
			<button type="button" class="refe-pannelli__scorri"><span><?php esc_html_e( 'Scorri', 'refe-core' ); ?></span><?php echo \Refe\Core\Plugin::freccia( 'giu' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- HTML fisso. ?></button>
		<?php endif; ?>
	</div>
</div>
