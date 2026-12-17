const formatterDate = new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
});

const formatterTime = new Intl.DateTimeFormat('ru-RU', {
    hour: 'numeric',
    minute: 'numeric',
    timeZone: 'UTC'
});


export const getFormattedDate = (date) => {
    if (!date) return '';
    return formatterDate.formatToParts(date)
        .filter(({ type }) => type !== 'literal')
        .map(({ value }) => value)
        .join(' ');
};
export const getFormattedTime = (date) => (date ? formatterTime.format(date) : '');
