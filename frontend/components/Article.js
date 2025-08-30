import { useDispatch, useSelector } from 'react-redux';
import { addBookmark, removeBookmark } from '../reducers/bookmarks';
import { addHideArticle } from '../reducers/hiddenArticles';
import Image from 'next/image';
import styles from '../styles/Article.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { useState,useEffect } from 'react';

function Article(props) {

	const dispatch = useDispatch();
	const user = useSelector((state) => state.user.value);
	
	const [hideArticle, setHideArticle] = useState(false)
	const hideArticles = useSelector((state) => state.hiddenArticles.value)

	useEffect(()=>{
		
		if (hideArticles.some(element => element.title === props.title)){
			setHideArticle(true)
		}else{
			setHideArticle(false)
		}

	},[hideArticles])

	

	const handleAddArticle = ()=>{
		dispatch(addHideArticle(props));
		setHideArticle(true)

	}
	const handleBookmarkClick = () => {
		if (!user.token) {
			return;
		}

		fetch(`http://localhost:3000/users/canBookmark/${user.token}`)
			.then(response => response.json())
			.then(data => {
				if (data.result && data.canBookmark) {
					if (props.isBookmarked) {
						dispatch(removeBookmark(props));
					} else {
						dispatch(addBookmark(props));
					}
				}
			});
	}

	let iconStyle = {};
	if (props.isBookmarked) {
		iconStyle = { 'color': '#E9BE59' };
	}

	return (
		!hideArticle && (
			<div className={styles.articles}>
			<div className={styles.articleHeader}>
				<h3>{props.title}</h3>
				<FontAwesomeIcon onClick={() => handleBookmarkClick()} icon={faBookmark} style={iconStyle} className={styles.bookmarkIcon} />
				{props.hideEyes && <FontAwesomeIcon icon={faEyeSlash} onClick={() => handleAddArticle()}  className={styles.eyesIcon}/>}
			</div>
			<h4 style={{ textAlign: "right" }}>- {props.author}</h4>
			<div className={styles.divider}></div>
			<Image src={props.urlToImage} alt={props.title} width={600} height={314} />
			<p>{props.description}</p>
		</div>) 
	);
}

export default Article;
