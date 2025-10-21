import {Link} from 'react-router-dom'

export default function MainSection(){
    const section = 
    [
        {name: 'फसल प्रबंधन', path: '/crop-management', bgColor: 'bg-blue-500' },
        { name: 'बाजार मूल्य', path: '/market-prices', bgColor: 'bg-green-500'},
        {name: 'AI समाधान', path: '/ai-solutions', bgColor: 'bg-yellow-500'},
        {name: 'जैविक खेती', path: '/organic-farming', bgColor: 'bg-orange-500'},
        {name: 'एनालिटिक्स', path: '/analytics', bgColor: 'bg-purple-500'},
        {name: 'ज्ञान भंडार', path: '/knowledge-base', bgColor: 'bg-sky-500'}
    ]
    return (
      <>
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h1 className="text-xl font-semibold mb-4 ">मुख्य सेक्शन</h1>
            <div className="grid grid-cols-2 gap-4">
                { section.map((section, index) => (
          <Link
            key={index}
            to={section.path}
            className={`flex items-center justify-center p-4 rounded-lg shadow-md text-white font-semibold transition-transform duration-200 transform hover:scale-105 ${section.bgColor}`}
          >
            {section.name}
          </Link>
        ))}
            </div>
        </div>
      </>
    )
}