function TellHello() {

  const sayHello = () => {
        alert('Hello, World!');
    };
  return (
    <div>
      <button onClick={sayHello}>Say Hello</button>
    </div>
  );
}

export default TellHello;