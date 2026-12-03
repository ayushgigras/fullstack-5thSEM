import ProfileImg from './ProfileImg'

function UserDetails({details = {name: '', img: '', imgAlt: '', city: ''}}) {
    const obj = details
    const imgProps = {img: details.img, imgAlt: details.imgAlt}
    return (
        <>
            <ProfileImg {...imgProps} />
            <p>
                {obj.name}
            </p>
            <p>
                {obj.city}
            </p>
        </>
    )
}1