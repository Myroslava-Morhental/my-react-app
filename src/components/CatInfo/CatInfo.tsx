import type { Cat } from '../../types/cat';

interface CatInfoProps {
  cat: Cat;
}

function CatInfo({
  cat: { name, image, email, age, available },
}: CatInfoProps) {
  return (
    <div>
      <img width="400px" src={image} alt={name} />
      <h3>{name}</h3>
      <p>{email}</p>
      <p>
        Age: <strong>{age}</strong>
      </p>
      <p>
        Available: <strong>{available ? 'Yes' : 'No'}</strong>
      </p>
    </div>
  );
}

export default CatInfo;
