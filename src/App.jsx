import React, { useEffect, useState } from "react";

const App = () => {
  const baseUrl =
    "https://script.google.com/macros/s/AKfycbzSo82BGAFaSVoxhi-yjCe4rPrkofa9Xdi5qmmQ__tp1JE1iAI52A_BFKd8Pp9eqdcY7Q/exec";
  const [list, setList] = useState([]);
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const getData = async () => {
    try {
      const res = await fetch(baseUrl);
      const data = await res.json();
      setList(data);
      console.log(data);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log(user);
    try {
      await fetch(baseUrl, {
        method: "POST",
        body: JSON.stringify({
          action: "add",
          ...user,
        }),
      });
    } catch (error) {
      console.log(error);
    }
    getData();
  };

  useEffect(() => {
    getData();
  }, []);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  return (
    <div>
      <div className="">
        {list.length == 0 ? (
          <p>no data yet </p>
        ) : (
          <ul>
            {list.map((el, i) => (
              <li key={i}>{el.name}</li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <form action="" onSubmit={onSubmitHandler}>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={onChangeHandler}
          />
          <input
            type="text"
            name="email"
            value={user.email}
            onChange={onChangeHandler}
          />
          <input
            type="text"
            name="phone"
            value={user.phone}
            onChange={onChangeHandler}
          />
          <input type="submit" />
        </form>
      </div>
    </div>
  );
};

export default App;
