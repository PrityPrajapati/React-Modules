function Greet(){
    function sayHello(name){
        alert('Button clicked!');
    }
    return <button onClick={()=>sayHello('ABC')}>Greet Me</button>;

}
export default Greet;