const Avatar = ({avatar, size = '50px'}) => {


    const style = {
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover'
    }

    return (
        <img style={style} src={avatar} alt="avatar" />

    )
}

export { Avatar}