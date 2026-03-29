import CreateRoomForm from './CreateRoomForm';
import JoinRoomForm from './JoinRoomForm';
import './index.css';

const Forms = () => {
  return (
    <div className="container">
      <CreateRoomForm />
      <JoinRoomForm />
    </div>
  );
};

export default Forms;