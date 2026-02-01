import express from 'express';
import { createUserValidationSchema } from './utils/validationSchema.mjs';
import { checkSchema, validationResult , matchedData } from 'express-validator';
const app = express();
const PORT = 3000;

const users =[
  {id: 1, name: "Alice"},
  {id: 2, name: "Bob"},
  {id: 3, name: "Charlie"},
  {id: 4, name: "David"},
  {id: 5, name: "Eve"},
  {id: 6, name: "Frank"}
]

const products =[
  {id: 1, name: "Laptop"},
  {id: 2, name: "Smartphone"},
  {id: 3, name: "Tablet"},
  {id: 4, name: "Monitor"},
  {id: 5, name: "Keyboard"},
  {id: 6, name: "Mouse"}
]

const getUserIndexById = (req, res, next)=>{
 const id = parseInt(req.params.id);
if(isNaN(id)){
  return res.status(400).send({msg: "Invalid user ID"});
}
const userIndex = users.findIndex((user) => user.id === id);
if(userIndex === -1){
  return res.status(404).send({msg: "User not found"});
}
req.userIndex = userIndex;
next();
}

const getParamsId = (req, res, next) => {
 const id = parseInt(req.params.id);
 if(isNaN(id)){
  return res.status(400).send({msg: "Invalid user ID"});
 }
req.id = id;
next();
}

app.get('/',(req, res)=>{
    res.send({msg: " bismillah"});
})

app.get('/api/users',(req, res)=>{
  const {query:{filter, value}}= req;
 if(filter && value){
    const filteredUsers = users.filter((user)=>user[filter].toLowerCase().includes(value));
    return res.send(filteredUsers);
  }
  res.send(users);
})

app.get('/api/users/:id', getParamsId,(req, res)=>{
  const id = req.id;
 // console.log(id)
  const user = users.find((user) => user.id === id);

  if(user)
{
  return res.send(user)
} 
return res.status(404).send({msg: "User not found"}); 

});

app.get('/api/products',(req, res)=>{
  const {query:{filter, value}}= req;
 if(filter && value){ 
    const filteredProducts = products.filter((product)=>product[filter].toLowerCase().includes(value));
    return res.send(filteredProducts);
  }
  res.send(products);
}) 

app.get('/api/products/:id',getParamsId,(req, res)=>{
  const id = req.id;
 // console.log(id) 
 
  const product = products.find((product) => product.id === id);

  if(product) 
{
  return res.send(product)
} 
return res.status(404).send({msg: "Product not found"}); 

});

app.use(express.json());

app.put('/api/users/:id' ,getUserIndexById,(req, res)=>{
  const userIndex= req.userIndex;
  const {body} = req;
users[userIndex] = { id: users[userIndex].id, ...body };
  return res.status(200).send(users[userIndex]);

});

app.patch('/api/users/:id',getUserIndexById,(req, res)=>{
const userIndex= req.userIndex;
const {body} = req;
users[userIndex] = {...users[userIndex], ...body};
res.status(200).send(users[userIndex]);
})

app.delete('/api/users/:id',getUserIndexById,(req, res)=>{
  const userIndex= req.userIndex;
  console.log(userIndex);
  users.splice(userIndex, 1);
   res.sendStatus(200);
})

app.post('/api/users',
  checkSchema(createUserValidationSchema),
  (req, res)=>{
   const result = validationResult(req);
  if (!result.isEmpty()) {
   return res.status(400).send({ errors: result.array() });
}

  const body = matchedData(req);  
  const newUser = {id:users[users.length-1].id+1, ...body}
  users.push(newUser);
  return res.status(201).send(newUser)


})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});