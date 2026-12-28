import symbol from '../assets/vexo-simbolo.webp'
import symbolSmall from '../assets/vexo-simbolo-small.webp'

/** Símbolo da Vexo em 3D sobre uma placa de circuito, no mesmo clima da imagem da hero. */
export default function AboutVisual() {
  return (
    <div className="about-symbol" aria-hidden="true">
      <img
        src={symbol}
        srcSet={`${symbolSmall} 760w, ${symbol} 1400w`}
        sizes="(max-width: 960px) 90vw, 580px"
        width={1400}
        height={1120}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="about-symbol-glow" />
    </div>
  )
}
