const productQuery = `*[_type == "product" && featured == true][0...4] {
  _id,
  title,
  slug,
  defaultProductVariant {
    price,
    images
  }
}`

const collectionQuery = `*[_type == "collection" && featured == true][0...3] {
  _id,
  title,
  slug,
  image
}`

export { productQuery, collectionQuery }