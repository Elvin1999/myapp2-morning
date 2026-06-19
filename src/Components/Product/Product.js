import React from "react";
import "./Product.css";
const style = {
  width: "auto",
  margin: "10px",
  textAlign: "center",
  border: "2px solid gray",
};

export default function Product(props) {
  const price = props.product.price;
  const discount = props.product.hasDiscount ? props.product.discount : 0;
  const priceWithDiscount = price - (price * discount) / 100;

  const imgStyle = {
    width: "200px",
    height: "150px",
    border: props.product.hasDiscount ? "4px solid red" : "none",
  };

  return (
    <div style={style}>
      <section style={{ display: "flex" }}>
        <section className="box">
          {props.product.hasDiscount && (
            <h3 className="discount">Discount {props.product.discount}%</h3>
          )}
          <img style={imgStyle} src={props.product.avatar} />
        </section>

        <span>
          <b>({props.no + 1})</b>
        </span>
        <h1>{props.product.name}</h1>
        <section>
          <br />
          <h2>Price {props.product.price}$</h2>
          <br />

          <h2>
            {props.product.hasDiscount && (
              <span>Discounted price {priceWithDiscount}$</span>
            )}
          </h2>
        </section>
      </section>
    </div>
  );
}
