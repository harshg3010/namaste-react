const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "abc" },
  "hello world created from react",
);

// console.log(heading);

const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement("div", { id: "child1" }, [
    React.createElement(
      "h1",
      { id: "grandchild1" },
      "Hello i am grandchild of parent",
    ),
    React.createElement(
      "h2",
      { id: "grandchild2" },
      "hello i m second grandchild of parent",
    ),
  ]),React.createElement("div", { id: "child2" }, [
    React.createElement(
      "h1",
      { id: "grandchild3" },
      "Hello i am grandchild of parent",
    ),
    React.createElement(
      "h2",
      { id: "grandchild4" },
      "hello i m second grandchild of parent",
    ),
  ]),
  ]
);

console.log(parent);

// render on heading through root
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
