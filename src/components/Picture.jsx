/*
 * Imagem de projeto ou dashboard no tamanho certo para a tela: o navegador escolhe em
 * `image.srcSet` (ver src/data/projectImages.js) a partir do espaço que ela ocupa, em `sizes`.
 */
export default function Picture({ image, sizes, alt = '', ...props }) {
  return (
    <img
      loading="lazy"
      decoding="async"
      sizes={sizes}
      srcSet={image.srcSet}
      src={image.thumb}
      alt={alt}
      {...props}
    />
  )
}
