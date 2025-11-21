import { Card } from './components/Card'
import { cardData } from './constants/index'
// const ipcHandle = () => window.electron.ipcRenderer.send('ping')

const App = () => {
  return (
    <>
      <div className="p-4 grid grid-flow-col grid-rows-4 gap-4">
        {cardData.map((data) => (
          <Card
            key={data.id}
            imgSrc={data.profile}
            company={data.company}
            timeAgo={data.timeAgo}
            position={data.position}
            badge={data.badges}
            salary={data.salary}
            location={data.location}
          />
        ))}
      </div>
    </>
  )
}

export default App
