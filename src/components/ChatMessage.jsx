import botImg from '../assets/botimg.png'
import userImg from '../assets/userprofile.jpg'
import './ChatMessage.css'
export function ChatMessage({message,sender}){
            return (
                <div className={
                    sender ==='user'?
                    'chat-message-user':
                    'chat-message-robot'
                }>
                    {sender =='robot' &&  <img src={botImg} className='class-message-profile' />}
                    <div className='chat-message-text'>
                    {message}
                    </div>
                    {sender =='user' && <img src={userImg} className='class-message-profile'/>}
                </div>
            )
         }