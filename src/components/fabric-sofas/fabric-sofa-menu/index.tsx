import React from 'react';
import styles from './style.module.scss';

interface FabricSofasMenuProps {
  // data: React.ReactNode[];
}
const FabricSofasMenu: React.FC<FabricSofasMenuProps> = () => {
  return (
    <>
      <div className={styles.categorynemu}>
        <div className="container-1200">
          <ul className={styles.catgnemulist}>
            <li>
              <a>Furniture</a>
            </li>
            <li>
              <a>Living Room Furniture</a>
            </li>
            <li>
              <a>Sofa Sets</a>
            </li>
            <li>
              <a className={styles.active}>Fabric Sofas</a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default FabricSofasMenu;
