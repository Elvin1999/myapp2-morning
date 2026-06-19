import logo from "./logo.svg";
import "./App.css";
import Todo from "./Components/Todo";
import Profile from "./Components/Profile/Profile";
import Item from "./Components/Item/Item";
import Product from "./Components/Product/Product";

const products = [
  {
    name: "Apple",
    price: 1200.5,
    avatar: "https://i.pcmag.com/imagery/reviews/03Zr1IMIMcjkF0kN3zxL5dv-2.jpg",
    hasDiscount: true,
    discount: 10,
  },
  {
    name: "Samsung",
    price: 1800.5,
    avatar:
      "https://i.redd.it/samsung-laptops-are-not-really-as-popular-as-you-would-v0-gxb4ksyqj5fc1.jpg?width=1280&format=pjpg&auto=webp&s=2f7a6fc72ed875741d045c56188fe03e10c975ca",
    hasDiscount: false,
    discount: 5,
  },
  {
    name: "Asus Zenbook Duo",
    price: 3900.5,
    avatar:
      "https://m.media-amazon.com/images/I/71xZUkl5dyL._AC_UF350,350_QL80_.jpg",
    hasDiscount: true,
    discount: 10,
  },
];

// const products=[];
function App() {
  let counter = 0;
  return (
    <div>
      {/* <Todo /> */}
      {/* <Profile /> */}
      {/* <Item/> */}

      {/* <Product product={products[0]} />
      <Product product={products[1]} />
      <Product product={products[2]} />
       */}

      {products.length == 0 ? (
        <h1>No products found</h1>
      ) : (
        products.map((p) => {
          return <Product key={++counter} product={p} no={counter} />;
        })
      )}
    </div>
  );
}

export default App;
