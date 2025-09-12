import data from "./data.json";
import Shoe from "./shoe";
import Detail from "./detail";
import Cart from "./cart";
import { useState } from "react";

export default function ShoeShop() {
  const [listShoe, _setListShoe] = useState(data);
  const [openModal, setOpenModal] = useState(false);
  const [selectedShoe, setSelectedShoe] = useState(null);
  const [listCart, setListCart] = useState([]);

  // khi Shoe bấm "Chi tiết" sẽ gọi hàm này
  const handleDataFromShoe = (data) => {
    console.log(data);
    setSelectedShoe(data);
    setOpenModal(true);
  };

  const handleClose = () => {
    setOpenModal(false);
    setSelectedShoe(null);
  };

  // Render danh sách shoe
  const renderListShoe = () => {
    return listShoe.map((phone) => {
      return (
        <Shoe
          key={phone.id}
          dataPhone={phone}
          handleDataFromShoe={handleDataFromShoe}
          handleAddFromShoe={handleAddFromShoe}
        />
      );
    });
  };

  // findIndexShoe
  const findIndexListCart = (id) => {
    return listCart.findIndex((item) => item.id == id);
  };

  const handleAddFromShoe = (data) => {
    console.log(data);
    const index = findIndexListCart(data.id);
    if (index != -1) {
      const newListCart = [...listCart];
      newListCart[index].quantity++;
      setListCart(newListCart);
    } else {
      const newShoe = {
        id: data.id,
        name: data.name,
        price: data.price,
        quantity: 1,
        image: data.image,
      };
      const newListCart = [...listCart, newShoe];
      setListCart(newListCart);
    }
  };

  const handleDeleteFromCart = (id) => {
    console.log(id);
    const newListCart = listCart.filter((item) => item.id != id);
    setListCart(newListCart);
  }

  const changeQuantityShoe = (id, type) => {
    console.log(id,type);
    const index = findIndexListCart(id);
    if(index != -1){
      const newListCart = [...listCart];
      const item = newListCart[index];
      if(type == "-"){
        item.quantity--;
      }
      else{
        item.quantity++;
      }
      
      if(item.quantity == 0){
        newListCart.splice(index,1);
      }
      setListCart(newListCart);
      }
    }
    

  return (
    <div className="container mx-auto py-5">
      <h1 className="font-bold text-5xl uppercase text-center py-5">
        Shoe Shop
      </h1>
      <Cart listCart={listCart} handleDeleteFromCart={handleDeleteFromCart} changeQuantityShoe={changeQuantityShoe}/>

      <div className="grid grid-cols-3 gap-5 justify-center items-center my-5">
        {renderListShoe()}
      </div>

      {openModal && selectedShoe && (
        <Detail
          dataShoe={selectedShoe}
          openModal={openModal}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
