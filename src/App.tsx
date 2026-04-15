import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./app/store";
import { toggleTheme } from "./features/toggleSlice";
import { addItem, clearCart, removeItem } from "./features/cartSlide";
import { logIn, logOut } from "./features/authentificationSlide";
import { useRef } from "react";
import Login from "./components/Login";

const App: React.FC = () => {
  const mode = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch<AppDispatch>();

  const items = useSelector((state: RootState) => state.cart.items);
  const totalPrice = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.price, 0)
  );

  const { user, isLoggedIn } = useSelector((state: RootState) => state.detail);

  const inputRef = useRef("");

  const dispatch1 = useDispatch<AppDispatch>();
  const dispatch2 = useDispatch<AppDispatch>();
  return (
    <>
      <div
        style={{
          backgroundColor: mode === "light" ? "#fff" : "#333",
          color: mode === "light" ? "#000" : "#fff",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h1>{mode === "light" ? "Light Mode" : "Dark Mode"}</h1>
        <button
          onClick={() => dispatch(toggleTheme())}
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Toggle Theme
        </button>
      </div>
      <div style={{ padding: "20px" }}>
        <h1>Shopping Cart</h1>

        <button
          onClick={() =>
            dispatch1(addItem({ id: Date.now(), name: "Apple", price: 5 }))
          }
        >
          Add Apple ($5)
        </button>
        <button
          onClick={() =>
            dispatch1(addItem({ id: Date.now(), name: "Orange", price: 3 }))
          }
        >
          Add Orange ($3)
        </button>
        <button onClick={() => dispatch(clearCart())}>Clear Cart</button>

        <h2>Items:</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}{" "}
              <button onClick={() => dispatch1(removeItem(item.id))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <h2>Total Price: ${totalPrice}</h2>
      </div>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial",
        }}
      >
        <h1>User Authentification</h1>
        {isLoggedIn ? (
          <>
            <h1>Welcome, {user?.name}</h1>
            <button onClick={() => dispatch2(logOut())}>Log Out</button>
          </>
        ) : (
          <>
            <h1>Please log in</h1>
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter your name"
            ></input>

            <button
              onClick={() =>
                dispatch(logIn({ id: 1, name: inputRef.current.value }))
              }
            >
              Log In
            </button>
          </>
        )}
      </div>

      <Login />
    </>
  );
};

export default App;
