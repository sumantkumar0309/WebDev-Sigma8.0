import './Product.css';
import Price from './Price';

function Product({ Title, description, idx }) {
     let oldPrice = [19.99, 999.99, 299.99];
     let newPrice = [45.99, 899.99, 249.99];
     let descriptionList = [
        "Ergonomic design with customizable buttons",
        "Scissor mechanism with low-profile keys",
        "27-inch 4K UHD display with HDR support",
        "Active Noise Cancellation and spatial audio"
     ];
    return (
        <div className="Product" >   
             <h4>{Title}</h4>
             <p>{descriptionList[idx] }</p>
             <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
        </div>

    );
}

export default Product;