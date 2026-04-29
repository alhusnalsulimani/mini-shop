import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../../features/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();  

  const { userId } = useSelector((state) => state.auth);
  const { items, isLoading, error } = useSelector((state) => state.cart);

  useEffect(() => {
    if (userId) {
      dispatch(fetchCart(userId));
    }
  }, [dispatch, userId]);

  const totalCost = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);


  if (isLoading) 
    return 
    <div className="container p-5">Loading cart...</div>;
  if (error) 
    return 
    <div className="container p-5 text-danger">Error: {error}</div>;

  return (
    <div className="container-fluid bg-white p-5">
        <h2 className="text-center mb-4">Card Items......</h2>
       {
        items.map((item,idx)=>{
          return(<div>
            <span>{item.name} - {item.quantity} x {item.price}={item.quantity*item.price}</span>
            <button 
            className='btn btn-primary m-4'
          
            >+</button>
            <button className='btn btn-primary m-4'
        
            >-</button>
          </div>)
        })
        
       }
       <p>Total cost: {totalCost}</p>
    </div>
  );
}