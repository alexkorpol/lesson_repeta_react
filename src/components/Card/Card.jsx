import data from '../../data.json';
import { Head } from '../Head/Head';
import { Container, Photo } from './Card.styled';
// import clsx from 'clsx'; //для использования с module
// import css from './Card.module.css'; //для использования с module
// import '../Head/Head.css' перекроет предыдущий файл стилей, если селекторы совпадут
// import styled from 'styled-components';


export const Card = ({ isOnline }) => {
  // console.log('isOnline', isOnline);
  return data.map(photo => {
    return (
        <Container key={photo.id} isHide={isOnline}>
        <Photo src={photo.url} alt={photo.title} />
        <div>
          <h5>Card title: {photo.title}</h5>
          <Head id="id_123" />
          <a href="http">Go somewhere</a>
        </div>
      </Container>
    );
  });
};
// !===========Bootstrup styles=============================
// export const Card = () => {
//   return data.map(photo => {
//     return (
//       <div
//         className="card mx-auto my-2"
//         key={photo.id}
//         style={{ width: '18rem' }}
//       >
//         <img src={photo.url} className="card-img-top" alt={photo.title} />
//         <div className="card-body">
//           <h5 className="card-title">Card title: {photo.title}</h5>
//           <Head classNam="card-title" id="id_123" />
//           <a href="http" className="btn btn-primary">
//             Go somewhere
//           </a>
//         </div>
//       </div>
//     );
//   });
// };

// !===== использование module =======
// export const Card = ({ isOnline }) => {
//   console.log('isOnline', isOnline);
//   return data.map(photo => {
//     return (
//       <div
//         key={photo.id}
//         // className={
//         //   isOnline 
//         //   ? `${css.main} ${css.red}` 
//         //   : `${css.main} ${css.blue}`
//         // }
//         // !==================================
//         // использование ф-ции clsx
//         // className={clsx(css.main, isOnline && css.red, !isOnline && css.blue)}
//         // !===============================
//         // 1-й вариант
//         // className={clsx(css.main, {
//         //   [css.red]:isOnline,
//         //   [css.blue]:!isOnline})}
//         //  2-й вариант
//         className={clsx(css.main, 
//           isOnline? css.red : css.blue)}
        
//       >
//         <img src={photo.url} alt={photo.title} className={css.photo} />
//         <div>
//           <h5>Card title: {photo.title}</h5>
//           <Head id="id_123" />
//           <a href="http">Go somewhere</a>
//         </div>
//       </div>
//     );
//   });
// };