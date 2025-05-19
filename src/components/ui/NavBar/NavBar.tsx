import { useState, type FormEvent } from "react"
import { Button, Col, Form, Navbar, Row } from "react-bootstrap"
import { useAppDispatch } from "../../../hooks/redux"
import { setGifts } from "../../../redux/slices/gift"
import styles from "./NavBar.module.css"

const API_KEY = import.meta.env.VITE_API_KEY
export const NavBar = ()=> {
  const dispatch = useAppDispatch()
const fetchGift = async (query:string) => {
    try {
        const response = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=12`)
        const data = await  response.json()
        const parseData = data.data.map((el:any) => ({
            urlGift: el.images.fixed_height.url,
            title: el.title,
        }))
        dispatch(setGifts(parseData))
    } catch (error) {
        console.warn(error)
        
    }
}
const [queryInput, setQueryInput] = useState('')

const submit = (e: FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    fetchGift(queryInput)
}
  return (
    <Navbar  className={styles.navbarCustom} expand="lg">
      <Form onSubmit={submit} className={styles.formContainer}>
        <Row>
          <Col xs="auto">
            <Form.Control
                onChange={(e) => { setQueryInput(e.target.value)}}
              type="text"
              placeholder="Search Gifts"
              className={styles.formControl}
            />
          </Col>
          <Col xs="auto">
            <Button type="submit" className={styles.buttonSubmit}>Submit</Button>
          </Col>
        </Row>
      </Form>
    </Navbar>
  )
}
