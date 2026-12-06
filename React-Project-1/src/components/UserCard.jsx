import './UserCard.css';

const UserCard = (props) => {
  return (
    <div className='container'>
      <article className="user-container">
      <div className="user-image-wrapper">
        <img id="user-image" src={props.image} alt={props.name} />
      </div>

      <div className="user-details">
        <span className="user-badge">{props.role}</span>
        <h2 id="user-name">{props.name}</h2>
        <p id="user-description">
          Description of Ashmit Singh — passionate about building clean, modern web experiences.
        </p>
      </div>
    </article>
    </div>
  );
};

export default UserCard;