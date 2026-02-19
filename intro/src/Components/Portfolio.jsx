import React from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import projectsData from '../project';
import './portfolio.css';

class Portfolio extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            projects: projectsData,
            selectedFilter : 'All'
        }
    }

    //Функция для получения уникальных категорий + "All"
    getFilters = () =>{
        const categories = this.state.projects.map(project => project.category)
        return ['All', ...new Set(categories)];
    };
    
    //Обработчик смены фильтра (передается в Toolbar)
    handleFilterSelect = (filter) => {
        this.setState({selectedFilter: filter});
    };

    // Метод для фильтрации проектов на основе активного фильтра
    getFilteredProjects = () => {
    const { projects, selectedFilter } = this.state;
    if (selectedFilter === 'All') {
      return projects;
    }
    return projects.filter(project => project.category === selectedFilter);
  };

   render() {
    const filters = this.getFilters();
    const filteredProjects = this.getFilteredProjects();

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={this.state.selectedFilter}
          onSelectFilter={this.handleFilterSelect}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;