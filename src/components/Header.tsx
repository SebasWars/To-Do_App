const Header = ({state, setState}: {state: boolean, setState: React.Dispatch<boolean>}) => {
  return (
    <div className="header flex justify-between items-center">
      <h1>To Do List 📓​</h1>
      <button onClick={() => setState(!state)} className="add_task_button flex justify-center items-center">
        <i className="fa-solid fa-plus"></i>
      </button>
    </div>
  );
};
export default Header;
