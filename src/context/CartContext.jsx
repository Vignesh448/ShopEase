import { createContext, useReducer } from "react";

export const CartContext = createContext();

const initialState = {

  cartItems: [],

};

function cartReducer(state, action) {

  switch (action.type) {

    case "ADD_TO_CART": {

      const existingItem = state.cartItems.find(

        (item) => item.id === action.payload.id

      );

      if (existingItem) {

        return {

          ...state,

          cartItems: state.cartItems.map((item) =>
item.id === action.payload.id

              ? {

                  ...item,

                  quantity: item.quantity + 1,

                }

              : item

          ),

        };

      }

      return {

        ...state,

        cartItems: [

          ...state.cartItems,

          {

            ...action.payload,

            quantity: 1,

          },

        ],

      };

    }

    case "REMOVE_FROM_CART":

      return {

        ...state,

        cartItems: state.cartItems.filter(

          (item) => item.id !== action.payload

        ),

      };

    case "INCREASE_QUANTITY":

      return {

        ...state,

        cartItems: state.cartItems.map((item) =>
item.id === action.payload

            ? {

                ...item,

                quantity: item.quantity + 1,

              }

            : item

        ),

      };

    case "DECREASE_QUANTITY":

      return {

        ...state,

        cartItems: state.cartItems

          .map((item) =>
item.id === action.payload

              ? {

                  ...item,

                  quantity: item.quantity - 1,

                }

              : item

          )

          .filter((item) => item.quantity > 0),

      };

    case "CLEAR_CART":

      return {

        ...state,

        cartItems: [],

      };

    default:

      return state;

  }

}

function CartProvider({ children }) {

  const [state, dispatch] = useReducer(

    cartReducer,

    initialState

  );

  const addToCart = (product) => {

    dispatch({

      type: "ADD_TO_CART",

      payload: product,

    });

  };

  const removeFromCart = (id) => {

    dispatch({

      type: "REMOVE_FROM_CART",

      payload: id,

    });

  };

  const increaseQuantity = (id) => {

    dispatch({

      type: "INCREASE_QUANTITY",

      payload: id,

    });

  };

  const decreaseQuantity = (id) => {

    dispatch({

      type: "DECREASE_QUANTITY",

      payload: id,

    });

  };

  const clearCart = () => {

    dispatch({

      type: "CLEAR_CART",

    });

  };

  return (
<CartContext.Provider

      value={{

        cartItems: state.cartItems,

        addToCart,

        removeFromCart,

        increaseQuantity,

        decreaseQuantity,

        clearCart,

      }}
>

      {children}
</CartContext.Provider>

  );

}

export default CartProvider;
 