let a = {count:1}
export const Head = ({classNam, id}) => {
   a.count += 1  
    console.log("===>>>", a.count);
    return  <p className={classNam} id={id}> I'm head number {a.count}</p>
}