import Product from "./Product";

function ProductTab() {

  let styles = {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
  }
     
  return (
    <div style={styles}  >
         
        <Product Title="Logitech Mx Master 3" description="Ergonomic design with customizable buttons" oldPrice={199.99} newPrice={149.99} idx={0} />
        <Product Title="Apple Magic Keyboard" description="Scissor mechanism with low-profile keys" oldPrice={129.99} newPrice={97.49} idx={1} />
        <Product Title="Dell UltraSharp Monitor" description="27-inch 4K UHD display with HDR support" oldPrice={499.99} newPrice={374.99} idx={2} />
        <Product Title="Samsung Galaxy Buds Pro" description="Active Noise Cancellation and spatial audio" oldPrice={179.99} newPrice={134.99} idx={3} />
    </div>

  )
}
export default ProductTab;