 
import format from 'date-fns/format'
import parse from 'date-fns/parse'
import startOfWeek from 'date-fns/startOfWeek'
import getDay from 'date-fns/getDay'
import enUS from 'date-fns/locale/en-US'

// Standard calendar styles
import 'react-big-calendar/lib/css/react-big-calendar.css'
 

const locales = {
  'en-US': enUS,
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

function CalendarView({ tasks = [] }) {
  
  // Transform your task data into "Events" the calendar understands
  const events = tasks.map((task) => {
    // Combine "2023-10-25" and "14:30" into a single Date object
    const startDateTime = new Date(`${task.date}T${task.time}`);
    
    // Create an end time (defaulting to 30 minutes after start)
    const endDateTime = new Date(startDateTime.getTime() + 30 * 60000);

    return {
      title: task.taskName,
      start: startDateTime,
      end: endDateTime,
      allDay: false,
      resource: task // Keep original task data inside for reference
    };
  });

  return (
    <div className="calendar-container" style={{ height: '80vh', padding: '20px', background: '#fff', borderRadius: '12px' }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        views={['month', 'week', 'day']}
        // Custom styling for the event "blocks" based on priority if needed
        eventPropGetter={(event) => {
          const backgroundColor = event.resource.priority === 'High' ? '#ff4d4d' : '#3182ce';
          return { style: { backgroundColor, borderRadius: '6px' } };
        }}
      />
    </div>
  )
}

export default CalendarView