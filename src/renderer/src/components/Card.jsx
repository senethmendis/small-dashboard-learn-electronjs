import electronLogo from '../assets/electron.svg'
import PropTypes from 'prop-types'

// Destructure props from the first argument (React passes a single props object)
export const Card = ({ company, timeAgo, position, badge, salary, location, imgSrc }) => {
  return (
    <div className="bg-white rounded-lg max-w-[350px] shadow-md p-4">
      <div className="mb-5 flex justify-between items-center">
        <img
          src={imgSrc || electronLogo}
          alt={company}
          className="bg-cover border border-gray-400/10 p-1 w-12 h-12 rounded-full flex justify-center items-center object-cover"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = electronLogo
          }}
        />
        <button className="inset-ring-gray-400/20 border border-gray-400/10 px-2 rounded-md bg-gray-400/10 py-1 text-xs font-medium text-gray-400">
          Saved
        </button>
      </div>

      <div>
        <h4 className="font-medium">
          {company} <span className="text-gray-300 text-sm">{timeAgo}</span>
        </h4>
        <h1 className="text-2xl font-bold">{position}</h1>
        <div className="space-x-2 my-2">
          {badge?.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center rounded-md bg-gray-400/10 px-2 py-1 text-xs font-medium text-gray-400 inset-ring inset-ring-gray-400/20"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="w-full">
          <hr className="boder border-b-0 border-gray-400 mt-16 mb-3" />
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <h4 className="font-medium text-sm">{salary}</h4>
              <p className="text-gray-300 text-sm">{location}</p>
            </div>
            <button className="text-sm px-3.5 py-1.5 bg-black hover:bg-black/85 text-white rounded-md">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

Card.propTypes = {
  company: PropTypes.string.isRequired,
  timeAgo: PropTypes.string,
  position: PropTypes.string.isRequired,
  badge: PropTypes.arrayOf(PropTypes.string),
  salary: PropTypes.string,
  location: PropTypes.string,
  imgSrc: PropTypes.string
}
