// import React, { Component, useReducer } from "react";
import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Greet from "./components/Greet";
import Welcome from "./components/Welcome";
import Hello from "./components/Hello";
import Message from "./components/Message";
import Counter from "./components/Counter";
import FunctionClick from "./components/FunctionClick";
import ClassClick from "./components/ClassClick";
import EventBind from "./components/EventBind";
import ParentComponent from "./components/ParentComponent";
import UserGreeting from "./components/UserGreeting";
import NameList from "./components/NameList";
import Stylesheet from "./components/Stylesheet";
import Inline from "./components/Inline";
// import "./appStyles.css"
import styles from "./appStyles.module.css";
import Form from "./components/Form";
import LifecycleA from "./components/LifecycleA";
import FragmentDemo from "./components/FragmentDemo";
import Table from "./components/Table";
import ParentComp from "./components/ParentComp";
import RefsDemo from "./components/RefsDemo";
import FocusInput from "./components/FocusInput";
import FRParentInput from "./components/FRParentInput";
import PortalDemo from "./components/PortalDemo";
import Hero from "./components/Hero";
import ErrorBoundary from "./components/ErrorBoundary";
import ClickCounter from "./components/ClickCounter";
import HoverCounter from "./components/HoverCounter";
import ClickCounterTwo from "./components/ClickCounterTwo";
import HoverCounterTwo from "./components/HoverCounterTwo";
import User from "./components/User";
import CounterTwo from "./components/CounterTwo";
import ComponentC from "./components/ComponentC";
import { UserProvider } from "./components/UserContext";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import ClassCounter from "./components/ClassCounter";
import HookCounter from "./components/HookCounter";
import HookCounterTwo from "./components/HookCounterTwo";
import HookCounterThree from "./components/HookCounterThree";
import HookCounterFour from "./components/HookCounterFour";
import ClassCounterOne from "./components/ClassCounterOne";
import HookCounterOne from "./components/HookCounterOne";
import ClassMouse from "./components/ClassMouse";
import HookMouse from "./components/HookMouse";
import MouseContainer from "./components/MouseContainer";
import IntervalClassCounter from "./components/IntervalClassCounter";
import IntervalHookCounter from "./components/IntervalHookCounter";
import DataFetching from "./components/DataFetching";
import ComponentCTwo from "./components/ComponentCTwo";
import CounterOne from "./components/CounterOne";
import NewCounterTwo from "./components/NewCounterTwo";
import CounterThree from "./components/CounterThree";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";
import ComponenttC from "./components/ComponenttC";
import UserContext from "./components/UserContext";
import DataFetchingOne from "./components/DataFetchingOne";
import DataFetchingTwo from "./components/DataFetchingTwo";
import ParentComponentt from "./components/ParentComponentt";
import Counterr from "./components/Counterr";
import FocusInputt from "./components/FocusInputt";
import ClassTimer from "./components/ClassTimer";
import HookTimer from "./components/HookTimer";
import DocTitleOne from "./components/DocTitleOne";
import DocTitleTwo from "./components/DocTitleTwo";
import CounterOnee from "./components/CounterOnee";
import CounterTwoo from "./components/CounterTwoo";
import UserForm from "./components/UserForm";
import UseState from "./components/UseState";
import UseReducer from "./components/UseReducer/UseReducer";
import ObjectUseState from "./components/Immutable State/ObjectUseState";
import ArrayUseState from "./components/Immutable State/ArrayUseState";
import Parent from "./components/Parent Child/Parent";
import ParentOne from "./components/Optimization/ParentOne";
import ChildOne from "./components/Optimization/ChildOne";
import GrandParent from "./components/Optimization/GrandParent";
import ParentTwo from "./components/Optimization/ParentTwo";
import ParentThree from "./components/Incorrect Optimization/ParentThree";
import ParentFour from "./components/Incorrect Optimization/ParentFour";
import ContextParent from "./components/Context/ContextParent";
import { ChildA } from "./components/Context/ContextChildren";

// export const UserContext = React.createContext();
// export const ChannelContext = React.createContext();

// export const CountContext = React.createContext();

// const initialState = 0;
// const reducer = (state, action) => {
//   switch (action) {
//     case "increment":
//       return state + 1;
//     case "decrement":
//       return state - 1;
//     case "reset":
//       return initialState;
//     default:
//       return state;
//   }
// };

// function App() {
//   const [count, dispatch] = useReducer(reducer, initialState);
//   return (
//     <UserContext.Provider
//       value={{ countState: count, countDispatch: dispatch }}
//     >
//       <div className="App">
//         Count - {count}
//         <ComponentA />
//         <ComponentB />
//         <ComponenttC />
//       </div>
//     </UserContext.Provider>
//   )
// }

function App() {
  return (
    <div className="App">
      <ContextParent>
        <ChildA />
      </ContextParent>
      {/* <ParentFour /> */}
      {/* <ParentThree /> */}
      {/* <ParentTwo /> */}
      {/* <GrandParent /> */}
      {/* <Parent /> */}
      {/* <ArrayUseState /> */}
      {/* <ObjectUseState /> */}
      {/* <UseReducer /> */}
      {/* <UseState /> */}
      {/* <UserForm /> */}
      {/* <CounterOnee /> */}
      {/* <CounterTwoo /> */}
      {/* <DocTitleOne /> */}
      {/* <DocTitleTwo /> */}
      {/* <ClassTimer /> */}
      {/* <HookTimer /> */}
      {/* <FocusInputt /> */}
      {/* <Counterr /> */}
      {/* <ParentComponentt /> */}
      {/* <DataFetchingOne /> */}
      {/* <DataFetchingTwo /> */}
    </div>
  );
}

// class App extends Component {
// render() {

// return (
// <div className="App">
{
  /* <CounterOne /> */
}
{
  /* <NewCounterTwo /> */
}
{
  /* <CounterThree /> */
}
{
  /* <UserContext.Provider value={"Tohid"}>
          <ChannelContext.Provider value={"Codevolution"}>
            <ComponentCTwo />
          </ChannelContext.Provider>
        </UserContext.Provider> */
}
{
  /* <DataFetching /> */
}
{
  /* <IntervalClassCounter /> */
}
{
  /* <IntervalHookCounter /> */
}
{
  /* <MouseContainer /> */
}
{
  /* <ClassMouse /> */
}
{
  /* <HookMouse /> */
}
{
  /* <ClassCounterOne /> */
}
{
  /* <HookCounterOne /> */
}
{
  /* <HookCounterFour /> */
}
{
  /* <HookCounterThree /> */
}
{
  /* <HookCounterTwo /> */
}
{
  /* <HookCounter /> */
}
{
  /* <ClassCounter /> */
}
{
  /* <PostForm /> */
}
{
  /* <PostList /> */
}
{
  /* <UserProvider value="Tohid">
          <ComponentC />
        </UserProvider> */
}
{
  /* <CounterTwo>
          {(count, incrementCount) => (
            <ClickCounterTwo count={count} incrementCount={incrementCount} />
          )}
        </CounterTwo>
        <CounterTwo>
          {(count, incrementCount) => (
            <HoverCounterTwo count={count} incrementCount={incrementCount} />
          )}
        </CounterTwo> */
}

{
  /* <ClickCounterTwo />
        <HoverCounterTwo />
        <User render={ (isLoggedIn) => isLoggedIn ? "Tohid" : "Guest"} /> */
}
{
  /* <ClickCounter name="Tohid"/> */
}
{
  /* <HoverCounter /> */
}
{
  /* <ErrorBoundary>
          <Hero heroName="Batman" />
        </ErrorBoundary>

        <ErrorBoundary>
          <Hero heroName="Superman" />
        </ErrorBoundary>
        
        <ErrorBoundary>
          <Hero heroName="Joker" />
        </ErrorBoundary> */
}
{
  /* <PortalDemo /> */
}
{
  /* <FRParentInput /> */
}
{
  /* <FocusInput /> */
}
{
  /* <RefsDemo /> */
}
{
  /* <ParentComp /> */
}
{
  /* <Table /> */
}
{
  /* <FragmentDemo /> */
}
{
  /* <LifecycleA /> */
}
{
  /* <Form /> */
}
{
  /* <h1 className='error'>Error</h1> */
}
{
  /* <h1 className={styles.success}>Success</h1> */
}
{
  /* <Inline /> */
}
{
  /* <Stylesheet primary={true} /> */
}
{
  /* <NameList /> */
}
{
  /* <UserGreeting /> */
}
{
  /* <ParentComponent /> */
}
{
  /* <EventBind /> */
}
{
  /* <FunctionClick /> */
}
{
  /* <ClassClick /> */
}
{
  /* <Counter /> */
}
{
  /* <Message /> */
}
{
  /* <Greet name="Bruce" heroName="Batman"> */
}
{
  /* <p>This is children props</p> */
}
{
  /* </Greet> */
}
{
  /* <Greet name="Clark" heroName="Superman"> */
}
{
  /* <button>Action</button> */
}
{
  /* </Greet> */
}
{
  /* <Greet name="Diana" heroName="Wonder Woman"/> */
}
{
  /* <Welcome name="Bruce" heroName="Batman"/> */
}
{
  /* <Welcome name="Bruce" heroName="Batman"/> */
}
{
  /* <Welcome name="Bruce" heroName="Batman"/> */
}
{
  /* <Hello /> */
}
// </div>
// );
// }
// }

export default App;
